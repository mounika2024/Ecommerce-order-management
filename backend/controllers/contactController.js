const Contact = require('../models/Contact');
const { sendResponse, sendError } = require('../utils/responseHandler');

// Submit contact form
exports.submitContact = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Validation
    if (!name || !email || !subject || !message) {
      return sendError(res, 400, 'All fields are required');
    }

    if (message.length < 10) {
      return sendError(res, 400, 'Message must be at least 10 characters long');
    }

    if (message.length > 2000) {
      return sendError(res, 400, 'Message must not exceed 2000 characters');
    }

    const validSubjects = ['general', 'support', 'billing', 'feature', 'partnership', 'other'];
    if (!validSubjects.includes(subject)) {
      return sendError(res, 400, `Subject must be one of: ${validSubjects.join(', ')}`);
    }

    // Get user info if authenticated
    const userId = req.user ? req.user.userId : null;

    // Get client info
    const ipAddress = req.ip || req.connection.remoteAddress;
    const userAgent = req.get('User-Agent');

    // Determine priority based on subject
    let priority = 'medium';
    if (subject === 'support' || subject === 'billing') {
      priority = 'high';
    }

    const contact = await Contact.create({
      name,
      email,
      subject,
      message,
      priority,
      userId,
      ipAddress,
      userAgent
    });

    sendResponse(res, 201, {
      id: contact.id,
      message: 'Thank you for your message! We\'ll get back to you soon.'
    }, 'Contact form submitted successfully');

  } catch (error) {
    console.error('Contact submission error:', error);
    sendError(res, 500, 'Failed to submit contact form');
  }
};

// Get all contacts (admin only)
exports.getAllContacts = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, subject, priority } = req.query;

    const offset = (page - 1) * limit;

    // Build where clause
    const where = {};
    if (status) where.status = status;
    if (subject) where.subject = subject;
    if (priority) where.priority = priority;

    const { count, rows } = await Contact.findAndCountAll({
      where,
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset),
      include: [{
        model: require('../models/User'),
        as: 'user',
        attributes: ['name', 'email'],
        required: false
      }]
    });

    sendResponse(res, 200, {
      contacts: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(count / limit)
      }
    }, 'Contacts retrieved successfully');

  } catch (error) {
    console.error('Get contacts error:', error);
    sendError(res, 500, 'Failed to retrieve contacts');
  }
};

// Get contact by ID (admin only)
exports.getContactById = async (req, res) => {
  try {
    const { id } = req.params;

    const contact = await Contact.findByPk(id, {
      include: [{
        model: require('../models/User'),
        as: 'user',
        attributes: ['name', 'email'],
        required: false
      }]
    });

    if (!contact) {
      return sendError(res, 404, 'Contact not found');
    }

    sendResponse(res, 200, contact, 'Contact retrieved successfully');

  } catch (error) {
    console.error('Get contact error:', error);
    sendError(res, 500, 'Failed to retrieve contact');
  }
};

// Update contact status (admin only)
exports.updateContactStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, priority } = req.body;

    if (!status) {
      return sendError(res, 400, 'Status is required');
    }

    const validStatuses = ['new', 'read', 'replied', 'closed'];
    if (!validStatuses.includes(status)) {
      return sendError(res, 400, `Status must be one of: ${validStatuses.join(', ')}`);
    }

    const validPriorities = ['low', 'medium', 'high', 'urgent'];
    if (priority && !validPriorities.includes(priority)) {
      return sendError(res, 400, `Priority must be one of: ${validPriorities.join(', ')}`);
    }

    const contact = await Contact.findByPk(id);

    if (!contact) {
      return sendError(res, 404, 'Contact not found');
    }

    await contact.update({
      status,
      ...(priority && { priority })
    });

    sendResponse(res, 200, contact, 'Contact status updated successfully');

  } catch (error) {
    console.error('Update contact status error:', error);
    sendError(res, 500, 'Failed to update contact status');
  }
};

// Delete contact (admin only)
exports.deleteContact = async (req, res) => {
  try {
    const { id } = req.params;

    const contact = await Contact.findByPk(id);

    if (!contact) {
      return sendError(res, 404, 'Contact not found');
    }

    await contact.destroy();

    sendResponse(res, 200, null, 'Contact deleted successfully');

  } catch (error) {
    console.error('Delete contact error:', error);
    sendError(res, 500, 'Failed to delete contact');
  }
};