const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const prisma = require('../prisma/client');

const register = async ({ email, password }) => {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    throw new Error('An account with this email already exists');
  }
  const hashed = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { email, password: hashed },
  });
  return { id: user.id, email: user.email, role: user.role };
};

const login = async ({ email, password }) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw new Error('Invalid email or password');
  }
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    throw new Error('Invalid email or password');
  }
  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
  return { token, user: { id: user.id, email: user.email, role: user.role } };
};

// If ADMIN_EMAIL and ADMIN_PASSWORD are set, make sure that admin exists
// with that password. Runs on every start, so changing ADMIN_PASSWORD in the
// hosting dashboard changes the live admin password.
const ensureAdmin = async () => {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) return;
  if (password.length < 12) {
    throw new Error('ADMIN_PASSWORD must be at least 12 characters');
  }
  const hashed = await bcrypt.hash(password, 10);
  await prisma.user.upsert({
    where: { email },
    update: { password: hashed, role: 'admin' },
    create: { email, password: hashed, role: 'admin' },
  });
  console.log(`Admin account ready: ${email}`);

  // The original seeded admin's password (admin123) was published in the
  // README, so that account is removed whenever a different admin is set.
  const LEAKED_ADMIN = 'admin@projectcompass.com';
  if (email.toLowerCase() !== LEAKED_ADMIN) {
    const { count } = await prisma.user.deleteMany({ where: { email: LEAKED_ADMIN } });
    if (count > 0) console.log(`Removed the old default admin account (${LEAKED_ADMIN}).`);
  }
};

module.exports = { register, login, ensureAdmin };