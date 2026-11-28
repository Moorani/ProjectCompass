require('dotenv').config({ quiet: true });
const bcrypt = require('bcryptjs');
const prisma = require('../src/prisma/client');

async function provisionAdmin() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    throw new Error('Set ADMIN_EMAIL to a valid email address.');
  }
  if (!password || [...password].length < 15 || bcrypt.truncates(password)) {
    throw new Error('Set ADMIN_PASSWORD to at least 15 characters and at most 72 UTF-8 bytes.');
  }

  const admin = { role: 'admin', password: await bcrypt.hash(password, 12) };
  await prisma.user.upsert({
    where: { email },
    update: admin,
    create: { email, ...admin },
  });
  console.log('Admin account provisioned.');
}

provisionAdmin()
  .catch((error) => {
    console.error(error.code ? 'Admin provisioning failed. Check the database connection and migrations.' : error.message);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
