require('dotenv').config();

function authMiddleware(req, res, next) {
  // With session-based auth, the session middleware populates req.session
  if (req.session && req.session.user) {
    req.user = req.session.user;
    return next();
  }
  return res.status(401).json({ message: 'Not authenticated' });
}

module.exports = authMiddleware;
