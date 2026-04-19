const jwt = require('jsonwebtoken');
require('dotenv').config();

module.exports = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ code: 'UNAUTHORIZED' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.membre = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ code: 'INVALID_TOKEN' });
  }
};