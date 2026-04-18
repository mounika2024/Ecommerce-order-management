// Response wrapper for consistent API responses
exports.sendResponse = (res, statusCode, data, message = '') => {
  res.status(statusCode).json({
    success: statusCode < 400,
    statusCode,
    message,
    data,
    timestamp: new Date().toISOString()
  });
};

// Pagination helper
exports.getPaginationParams = (query) => {
  const page = parseInt(query.page) || 1;
  const limit = parseInt(query.limit) || 10;
  const skip = (page - 1) * limit;

  return { page, limit, skip };
};

// Error response
exports.sendError = (res, statusCode, message) => {
  res.status(statusCode).json({
    success: false,
    statusCode,
    message,
    data: null,
    timestamp: new Date().toISOString()
  });
};
