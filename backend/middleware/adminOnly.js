// middleware/adminOnly.js
export default function adminOnly(req, res, next) {
  console.log('adminOnly middleware req.user:', req.user);
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required', user: req.user });
  }
  next();
}
