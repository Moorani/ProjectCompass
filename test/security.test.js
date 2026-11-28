const assert = require('node:assert/strict');
const { randomBytes } = require('node:crypto');
const { once } = require('node:events');
const { test } = require('node:test');
const bcrypt = require('bcryptjs');
const prismaPath = require.resolve('../src/prisma/client');
const prisma = {
  user: { findUnique() {} },
  project: { create() {}, findMany() {} },
  category: { findMany() {} },
};
require.cache[prismaPath] = { exports: prisma };

process.env.JWT_SECRET = randomBytes(32).toString('hex');
const app = require('../src/index');

test('admin authentication and catalog authorization', async (t) => {
  const password = randomBytes(24).toString('hex');
  const user = {
    id: 1,
    email: 'owner@example.test',
    password: await bcrypt.hash(password, 12),
    role: 'admin',
    updatedAt: new Date(),
  };
  t.mock.method(prisma.user, 'findUnique', async ({ where }) => {
    return where.email === user.email || where.id === user.id ? user : null;
  });
  const createProject = t.mock.method(prisma.project, 'create', async ({ data }) => data);
  t.mock.method(prisma.project, 'findMany', async () => []);
  t.mock.method(prisma.category, 'findMany', async () => {
    throw new Error('Internal database details');
  });

  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => server.close());

  const request = (path, method = 'GET', body, token) => {
    const headers = {};
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    if (token) headers.Authorization = `Bearer ${token}`;
    return fetch(`http://127.0.0.1:${server.address().port}/api${path}`, {
      method,
      headers,
      body: JSON.stringify(body),
    });
  };

  assert.equal((await request('/projects')).status, 200);
  const failedRead = await request('/categories');
  assert.equal(failedRead.status, 500);
  assert.deepEqual(await failedRead.json(), { success: false, error: 'Internal server error' });

  const credentials = { email: user.email, password };
  assert.equal((await request('/auth/register', 'POST', credentials)).status, 404);
  const login = await request('/auth/login', 'POST', credentials);
  assert.equal(login.status, 200);
  assert.equal(login.headers.get('cache-control'), 'no-store');
  const { data: { token } } = await login.json();

  const project = {
    title: 'Example', description: 'Description', problem: 'Problem',
    targetUsers: 'Students', difficulty: 'Beginner', effort: '1 week', categoryId: 1,
  };
  assert.equal((await request('/projects', 'POST', project, token)).status, 201);

  user.role = 'user';
  for (const resource of ['projects', 'categories']) {
    for (const [method, path] of [['POST', `/${resource}`], ['PUT', `/${resource}/1`], ['DELETE', `/${resource}/1`]]) {
      assert.equal((await request(path, method)).status, 401);
      assert.equal((await request(path, method, undefined, token)).status, 403);
    }
  }

  user.role = 'admin';
  user.updatedAt = new Date(user.updatedAt.getTime() + 1000);
  assert.equal((await request('/projects', 'POST', project, token)).status, 401);
  assert.equal(createProject.mock.callCount(), 1);

  user.role = 'user';
  const refused = await request('/auth/login', 'POST', credentials);
  assert.equal(refused.status, 401);
  assert.deepEqual(await refused.json(), { success: false, error: 'Invalid email or password' });
  for (let attempt = 0; attempt < 9; attempt++) {
    assert.equal((await request('/auth/login', 'POST', { ...credentials, password: [] })).status, 400);
  }
  assert.equal((await request('/auth/login', 'POST', credentials)).status, 429);
});
