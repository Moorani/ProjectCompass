const jwt = require('jsonwebtoken');
const prisma = require('../prisma/client');

const requireAdmin = async (req, res, next) => {
  const token = req.get('Authorization')?.match(/^Bearer (\S+)$/i)?.[1];
  if (!token) {
    return res.status(401).json({ success: false, error: 'Sign in required' });
  }

  let claims;
  try {
    claims = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ['HS256'],
      issuer: 'projectcompass',
      audience: 'projectcompass-admin',
    });
  } catch {
    return res.status(401).json({ success: false, error: 'Session is invalid or expired' });
  }

  if (!Number.isSafeInteger(claims.id) || !Number.isSafeInteger(claims.accountVersion)) {
    return res.status(401).json({ success: false, error: 'Session is invalid or expired' });
  }

  const user = await prisma.user.findUnique({
    where: { id: claims.id },
    select: { role: true, updatedAt: true },
  });
  if (!user || user.role !== 'admin') {
    return res.status(403).json({ success: false, error: 'Admin access required' });
  }

  if (user.updatedAt.getTime() !== claims.accountVersion) {
    return res.status(401).json({ success: false, error: 'Session is invalid or expired' });
  }

  next();
};

module.exports = { requireAdmin };
