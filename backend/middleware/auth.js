const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Authenticate via JWT Token (from header)
exports.authenticateJWT = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]; // Bearer token

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'No token provided. Please include Authorization header with Bearer token'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findByPk(decoded.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token',
      error: error.message
    });
  }
};

// Authenticate via API Token (from header or query)
exports.authenticateAPIToken = async (req, res, next) => {
  try {
    const apiToken = req.headers['x-api-token'] || req.query.api_token;

    if (!apiToken) {
      return res.status(401).json({
        success: false,
        message: 'No API token provided. Use X-API-Token header or api_token query parameter'
      });
    }

    const user = await User.findOne({ where: { apiToken } });

    if (!user || !user.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Invalid or inactive API token'
      });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Authentication failed',
      error: error.message
    });
  }
};

// Check admin role
exports.checkAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Admin privileges required'
    });
  }
  next();
};

// Error handling middleware
exports.errorHandler = (err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';

  res.status(status).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};
