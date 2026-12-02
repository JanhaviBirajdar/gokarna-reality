import jwt from 'jsonwebtoken';

const FALLBACK_DEV_SECRET = 'gokarna-realty-dev-jwt-secret-change-in-prod';

export function getJwtSecret() {
  return process.env.JWT_SECRET?.trim() || FALLBACK_DEV_SECRET;
}

export function requireAdmin(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ error: 'Authentication required.' });
  }

  try {
    const decoded = jwt.verify(token, getJwtSecret());
    if (decoded.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required.' });
    }
    req.admin = decoded;
    return next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired session token.' });
  }
}

