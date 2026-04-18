const User = require('../models/User');
const { generateToken, generateAPIToken } = require('../utils/tokenUtils');
const { sendResponse, sendError } = require('../utils/responseHandler');

// Register user
exports.registerUser = async (req, res) => {
  try {
    const { name, email, password, phone, address } = req.body;

    // Validation
    if (!name || !email || !password) {
      return sendError(res, 400, 'Name, email, and password are required');
    }

    // Check if user already exists
    let user = await User.findOne({ where: { email } });
    if (user) {
      return sendError(res, 400, 'User already exists with that email');
    }

    // Create user
    user = await User.create({
      name,
      email,
      password,
      phone: phone || '',
      street: address?.street || null,
      city: address?.city || null,
      state: address?.state || null,
      zipCode: address?.zipCode || null,
      country: address?.country || null
    });

    // Generate tokens
    const jwtToken = generateToken(user.id);
    const apiToken = generateAPIToken();

    // Store API token
    user.apiToken = apiToken;
    await user.save();

    sendResponse(res, 201, {
      userId: user.userId,
      name: user.name,
      email: user.email,
      phone: user.phone,
      jwtToken,
      apiToken,
      role: user.role
    }, 'User registered successfully');
  } catch (error) {
    sendError(res, 500, error.message);
  }
};

// Login user
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return sendError(res, 400, 'Email and password are required');
    }

    // Get user
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return sendError(res, 401, 'Invalid credentials');
    }

    // Check password
    const isPasswordValid = await user.matchPassword(password);
    if (!isPasswordValid) {
      return sendError(res, 401, 'Invalid credentials');
    }

    // Generate tokens
    const jwtToken = generateToken(user.id);
    let apiToken = user.apiToken;

    // Generate new API token if not exists
    if (!apiToken) {
      apiToken = generateAPIToken();
      user.apiToken = apiToken;
      await user.save();
    }

    sendResponse(res, 200, {
      userId: user.userId,
      name: user.name,
      email: user.email,
      jwtToken,
      apiToken,
      role: user.role
    }, 'Login successful');
  } catch (error) {
    sendError(res, 500, error.message);
  }
};

// Get user profile
exports.getUserProfile = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ['password'] }
    });

    if (!user) {
      return sendError(res, 404, 'User not found');
    }

    sendResponse(res, 200, {
      userId: user.userId,
      name: user.name,
      email: user.email,
      phone: user.phone,
      address: {
        street: user.street,
        city: user.city,
        state: user.state,
        zipCode: user.zipCode,
        country: user.country
      },
      role: user.role,
      isActive: user.isActive,
      createdAt: user.createdAt
    }, 'Profile retrieved successfully');
  } catch (error) {
    sendError(res, 500, error.message);
  }
};

// Update user profile
exports.updateUserProfile = async (req, res) => {
  try {
    const { name, phone, address } = req.body;

    const user = await User.findByPk(req.user.id);
    if (!user) {
      return sendError(res, 404, 'User not found');
    }

    await user.update({
      ...(name && { name }),
      ...(phone && { phone }),
      ...(address && {
        street: address.street,
        city: address.city,
        state: address.state,
        zipCode: address.zipCode,
        country: address.country
      })
    });

    sendResponse(res, 200, {
      userId: user.userId,
      name: user.name,
      email: user.email,
      phone: user.phone,
      address: {
        street: user.street,
        city: user.city,
        state: user.state,
        zipCode: user.zipCode,
        country: user.country
      }
    }, 'Profile updated successfully');
  } catch (error) {
    sendError(res, 500, error.message);
  }
};

// Get user's API token
exports.getAPIToken = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id);

    if (!user) {
      return sendError(res, 404, 'User not found');
    }

    sendResponse(res, 200, {
      apiToken: user.apiToken,
      userId: user.userId
    }, 'API Token retrieved successfully');
  } catch (error) {
    sendError(res, 500, error.message);
  }
};

// Regenerate API Token
exports.regenerateAPIToken = async (req, res) => {
  try {
    const newAPIToken = generateAPIToken();

    const user = await User.findByPk(req.user.id);
    if (!user) {
      return sendError(res, 404, 'User not found');
    }

    user.apiToken = newAPIToken;
    await user.save();

    sendResponse(res, 200, {
      apiToken: user.apiToken,
      userId: user.userId
    }, 'API Token regenerated successfully');
  } catch (error) {
    sendError(res, 500, error.message);
  }
};
