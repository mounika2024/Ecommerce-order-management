const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');

// Generate JWT Token
exports.generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d'
  });
};

// Generate API Token
exports.generateAPIToken = () => {
  // Format: ecom_<uuid>_<random>
  const token = `ecom_${uuidv4()}_${Date.now()}`;
  return token;
};

// Verify JWT Token
exports.verifyToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return null;
  }
};
