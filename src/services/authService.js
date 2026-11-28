const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const prisma = require('../prisma/client');

// Use the same bcrypt cost for missing accounts as for provisioned admins.
const dummyHash = bcrypt.hashSync('unused password for timing equalization', 12);

const login = async ({ email, password }) => {
  const user = await prisma.user.findUnique({ where: { email } });
  const isAdmin = user?.role === 'admin';
  const valid = await bcrypt.compare(password, isAdmin ? user.password : dummyHash);
  if (!isAdmin || !valid) {
    return null;
  }

  const token = jwt.sign(
    { id: user.id, accountVersion: user.updatedAt.getTime() },
    process.env.JWT_SECRET,
    {
      algorithm: 'HS256',
      issuer: 'projectcompass',
      audience: 'projectcompass-admin',
      expiresIn: '1h',
    }
  );
  return { token, user: { id: user.id, email: user.email, role: user.role } };
};

module.exports = { login };
