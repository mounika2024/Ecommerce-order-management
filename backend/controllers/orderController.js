const Order = require('../models/Order');
const { sendResponse, sendError, getPaginationParams } = require('../utils/responseHandler');

// Create new order
exports.createOrder = async (req, res) => {
  try {
    const {
      items,
      paymentMethod,
      shippingAddress,
      tax = 0,
      discount = 0,
      notes = ''
    } = req.body;

    // Validation
    if (!items || !Array.isArray(items) || items.length === 0) {
      return sendError(res, 400, 'Items array is required and must not be empty');
    }

    if (!paymentMethod) {
      return sendError(res, 400, 'Payment method is required');
    }

    if (!shippingAddress) {
      return sendError(res, 400, 'Shipping address is required');
    }

    // Calculate totals
    let totalAmount = 0;
    const validatedItems = items.map(item => {
      if (!item.productId || !item.productName || !item.quantity || !item.price) {
        throw new Error('Each item must have productId, productName, quantity, and price');
      }

      const subtotal = item.quantity * item.price;
      totalAmount += subtotal;

      return {
        productId: item.productId,
        productName: item.productName,
        quantity: item.quantity,
        price: item.price,
        subtotal
      };
    });

    const finalAmount = totalAmount + tax - discount;

    if (finalAmount <= 0) {
      return sendError(res, 400, 'Order amount must be greater than 0');
    }

    // Create order
    const order = await Order.create({
      userId: req.user.userId,
      items: validatedItems,
      totalAmount,
      tax,
      discount,
      finalAmount,
      paymentMethod,
      street: shippingAddress.street || '',
      city: shippingAddress.city || '',
      state: shippingAddress.state || '',
      zipCode: shippingAddress.zipCode || '',
      country: shippingAddress.country || '',
      phone: shippingAddress.phone || '',
      notes
    });

    sendResponse(res, 201, {
      orderId: order.orderId,
      userId: order.userId,
      items: order.items,
      totalAmount: parseFloat(order.totalAmount),
      tax: parseFloat(order.tax),
      discount: parseFloat(order.discount),
      finalAmount: parseFloat(order.finalAmount),
      status: order.status,
      paymentStatus: order.paymentStatus,
      paymentMethod: order.paymentMethod,
      shippingAddress: {
        street: order.street,
        city: order.city,
        state: order.state,
        zipCode: order.zipCode,
        country: order.country,
        phone: order.phone
      },
      createdAt: order.createdAt
    }, 'Order created successfully');
  } catch (error) {
    sendError(res, 400, error.message);
  }
};

// Get all orders (with pagination)
exports.getOrders = async (req, res) => {
  try {
    const { page, limit, skip } = getPaginationParams(req.query);
    const { status, paymentStatus } = req.query;

    // Build filter
    const where = { userId: req.user.userId };
    if (status) where.status = status;
    if (paymentStatus) where.paymentStatus = paymentStatus;

    const { count, rows } = await Order.findAndCountAll({
      where,
      order: [['createdAt', 'DESC']],
      limit,
      offset: skip
    });

    const orders = rows.map(order => ({
      ...order.toJSON(),
      totalAmount: parseFloat(order.totalAmount),
      tax: parseFloat(order.tax),
      discount: parseFloat(order.discount),
      finalAmount: parseFloat(order.finalAmount)
    }));

    sendResponse(res, 200, {
      orders,
      pagination: {
        total: count,
        page,
        limit,
        pages: Math.ceil(count / limit)
      }
    }, 'Orders retrieved successfully');
  } catch (error) {
    sendError(res, 500, error.message);
  }
};

// Get single order by ID
exports.getOrderById = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findOne({
      where: {
        orderId,
        userId: req.user.userId
      }
    });

    if (!order) {
      return sendError(res, 404, 'Order not found');
    }

    const response = {
      ...order.toJSON(),
      totalAmount: parseFloat(order.totalAmount),
      tax: parseFloat(order.tax),
      discount: parseFloat(order.discount),
      finalAmount: parseFloat(order.finalAmount)
    };

    sendResponse(res, 200, response, 'Order retrieved successfully');
  } catch (error) {
    sendError(res, 500, error.message);
  }
};

// Update order status
exports.updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status, trackingNumber, notes } = req.body;

    if (!status) {
      return sendError(res, 400, 'Status is required');
    }

    const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return sendError(res, 400, `Status must be one of: ${validStatuses.join(', ')}`);
    }

    const order = await Order.findOne({ where: { orderId } });

    if (!order) {
      return sendError(res, 404, 'Order not found');
    }

    await order.update({
      status,
      ...(trackingNumber && { trackingNumber }),
      ...(notes && { notes })
    });

    const response = {
      ...order.toJSON(),
      totalAmount: parseFloat(order.totalAmount),
      tax: parseFloat(order.tax),
      discount: parseFloat(order.discount),
      finalAmount: parseFloat(order.finalAmount)
    };

    sendResponse(res, 200, response, 'Order status updated successfully');
  } catch (error) {
    sendError(res, 500, error.message);
  }
};

// Update payment status (Admin/System)
exports.updatePaymentStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { paymentStatus } = req.body;

    if (!paymentStatus) {
      return sendError(res, 400, 'Payment status is required');
    }

    const validStatuses = ['pending', 'completed', 'failed', 'refunded'];
    if (!validStatuses.includes(paymentStatus)) {
      return sendError(res, 400, `Status must be one of: ${validStatuses.join(', ')}`);
    }

    const order = await Order.findOne({ where: { orderId } });

    if (!order) {
      return sendError(res, 404, 'Order not found');
    }

    await order.update({ paymentStatus });

    const response = {
      ...order.toJSON(),
      totalAmount: parseFloat(order.totalAmount),
      tax: parseFloat(order.tax),
      discount: parseFloat(order.discount),
      finalAmount: parseFloat(order.finalAmount)
    };

    sendResponse(res, 200, response, 'Payment status updated successfully');
  } catch (error) {
    sendError(res, 500, error.message);
  }
};

// Cancel order
exports.cancelOrder = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findOne({
      where: {
        orderId,
        userId: req.user.userId
      }
    });

    if (!order) {
      return sendError(res, 404, 'Order not found');
    }

    if (['shipped', 'delivered', 'cancelled'].includes(order.status)) {
      return sendError(res, 400, `Cannot cancel order with status: ${order.status}`);
    }

    await order.update({
      status: 'cancelled',
      paymentStatus: 'refunded'
    });

    const response = {
      ...order.toJSON(),
      totalAmount: parseFloat(order.totalAmount),
      tax: parseFloat(order.tax),
      discount: parseFloat(order.discount),
      finalAmount: parseFloat(order.finalAmount)
    };

    sendResponse(res, 200, response, 'Order cancelled successfully');
  } catch (error) {
    sendError(res, 500, error.message);
  }
};

// Get all orders (Admin only)
exports.getAllOrders = async (req, res) => {
  try {
    const { page, limit, skip } = getPaginationParams(req.query);
    const { status, paymentStatus, userId } = req.query;

    // Build filter
    const where = {};
    if (status) where.status = status;
    if (paymentStatus) where.paymentStatus = paymentStatus;
    if (userId) where.userId = userId;

    const { count, rows } = await Order.findAndCountAll({
      where,
      order: [['createdAt', 'DESC']],
      limit,
      offset: skip
    });

    const orders = rows.map(order => ({
      ...order.toJSON(),
      totalAmount: parseFloat(order.totalAmount),
      tax: parseFloat(order.tax),
      discount: parseFloat(order.discount),
      finalAmount: parseFloat(order.finalAmount)
    }));

    sendResponse(res, 200, {
      orders,
      pagination: {
        total: count,
        page,
        limit,
        pages: Math.ceil(count / limit)
      }
    }, 'All orders retrieved successfully');
  } catch (error) {
    sendError(res, 500, error.message);
  }
};
