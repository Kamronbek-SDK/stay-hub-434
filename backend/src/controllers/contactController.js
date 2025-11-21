const Contact = require('../models/Contact');
const mongoose = require('mongoose');

/**
 * Submit a new contact form message
 * @route POST /api/contact
 * @access Public
 */
const submitContact = async (req, res, next) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      subject,
      message,
      category,
      priority = 'normal',
      source = 'website',
      consentGiven,
      marketingConsent = false,
      language = 'en',
      timezone = 'UTC'
    } = req.body;

    // Validate required fields
    const requiredFields = ['firstName', 'lastName', 'email', 'subject', 'message', 'category', 'consentGiven'];
    const missingFields = requiredFields.filter(field => !req.body[field]);
    
    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields',
        missingFields
      });
    }

    // Validate consent
    if (!consentGiven) {
      return res.status(400).json({
        success: false,
        message: 'Privacy consent is required to submit the contact form'
      });
    }

    // Validate category
    const validCategories = [
      'general_inquiry',
      'booking_support', 
      'technical_issue',
      'complaint',
      'suggestion',
      'partnership',
      'media_press',
      'billing',
      'cancellation',
      'other'
    ];
    
    if (!validCategories.includes(category)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid category selected',
        validCategories
      });
    }

    // Validate priority if provided
    const validPriorities = ['low', 'normal', 'high', 'urgent'];
    if (priority && !validPriorities.includes(priority)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid priority level',
        validPriorities
      });
    }

    // Extract request metadata
    const ipAddress = req.ip || req.connection.remoteAddress || req.socket.remoteAddress || 
                      (req.connection.socket ? req.connection.socket.remoteAddress : null);
    const userAgent = req.get('User-Agent');
    const referrer = req.get('Referer');

    // Check for recent submissions from same email (rate limiting)
    const recentSubmissions = await Contact.countDocuments({
      email: email.toLowerCase(),
      createdAt: {
        $gte: new Date(Date.now() - 60 * 60 * 1000) // Last hour
      }
    });

    if (recentSubmissions >= 3) {
      return res.status(429).json({
        success: false,
        message: 'Too many submissions. Please wait before submitting again.',
        retryAfter: '1 hour'
      });
    }

    // Check for duplicate submissions (same email, subject, and message within last 24 hours)
    const duplicateCheck = await Contact.findOne({
      email: email.toLowerCase(),
      subject: subject.trim(),
      message: message.trim(),
      createdAt: {
        $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) // Last 24 hours
      }
    });

    if (duplicateCheck) {
      return res.status(409).json({
        success: false,
        message: 'A similar message has already been submitted recently',
        existingSubmissionId: duplicateCheck._id
      });
    }

    // Auto-assign priority based on category
    let finalPriority = priority;
    if (category === 'technical_issue' || category === 'complaint' || category === 'billing') {
      finalPriority = finalPriority === 'normal' ? 'high' : finalPriority;
    }
    if (category === 'cancellation') {
      finalPriority = 'urgent';
    }

    // Create contact document
    const contactData = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.toLowerCase().trim(),
      phone: phone ? phone.trim() : undefined,
      subject: subject.trim(),
      message: message.trim(),
      category,
      priority: finalPriority,
      source,
      userAgent,
      ipAddress,
      referrer,
      consentGiven,
      marketingConsent,
      language,
      timezone
    };

    const contact = new Contact(contactData);
    await contact.save();

    // Determine auto-response message based on category
    const autoResponses = {
      general_inquiry: 'Thank you for your inquiry. We will respond within 24-48 hours.',
      booking_support: 'We have received your booking inquiry. Our team will assist you within 2-4 hours.',
      technical_issue: 'We are aware of your technical issue and will prioritize a response within 1-2 hours.',
      complaint: 'We take your complaint seriously and will investigate this matter within 4-8 hours.',
      suggestion: 'Thank you for your valuable suggestion. We appreciate your feedback.',
      partnership: 'Thank you for your interest in partnership opportunities. We will review and respond within 3-5 business days.',
      media_press: 'Thank you for your media inquiry. Our press team will respond within 24 hours.',
      billing: 'We have received your billing inquiry and will resolve this within 2-4 hours.',
      cancellation: 'We are processing your cancellation request urgently and will respond within 1 hour.',
      other: 'Thank you for contacting us. We will respond to your message soon.'
    };

    // Generate reference number
    const referenceNumber = `CT${Date.now().toString().slice(-8)}${contact._id.toString().slice(-4).toUpperCase()}`;

    // In a real application, you would:
    // 1. Send email notification to admin team
    // 2. Send auto-response email to user
    // 3. Create ticket in support system
    // 4. Trigger webhooks if configured

    // Simulate email sending (placeholder)
    const emailPromises = [];
    
    // Send notification to admin team
    emailPromises.push(
      simulateEmailSend({
        to: 'support@company.com',
        subject: `New Contact Form Submission - ${category.replace('_', ' ').toUpperCase()}`,
        template: 'admin_notification',
        data: {
          contact: contact.toObject(),
          referenceNumber,
          priority: finalPriority,
          isUrgent: finalPriority === 'urgent'
        }
      })
    );
    
    // Send auto-response to user
    emailPromises.push(
      simulateEmailSend({
        to: contact.email,
        subject: `Thank you for contacting us - Reference #${referenceNumber}`,
        template: 'user_autoresponse',
        data: {
          fullName: contact.fullName,
          referenceNumber,
          autoResponse: autoResponses[category],
          category: category.replace('_', ' ').charAt(0).toUpperCase() + category.replace('_', ' ').slice(1),
          estimatedResponseTime: getEstimatedResponseTime(finalPriority)
        }
      })
    );

    // Execute email sending (simulated)
    await Promise.all(emailPromises);

    // Prepare response data (excluding sensitive information)
    const responseData = {
      _id: contact._id,
      referenceNumber,
      fullName: contact.fullName,
      email: contact.email,
      subject: contact.subject,
      category: contact.category,
      priority: contact.priority,
      status: contact.status,
      isSpam: contact.isSpam,
      autoResponse: autoResponses[category],
      estimatedResponseTime: getEstimatedResponseTime(finalPriority),
      submittedAt: contact.createdAt
    };

    // Success response
    res.status(201).json({
      success: true,
      message: 'Your message has been submitted successfully',
      data: responseData
    });

  } catch (error) {
    console.error('Error submitting contact form:', error);
    
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => ({
        field: err.path,
        message: err.message
      }));
      
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validationErrors
      });
    }
    
    next(error);
  }
};

/**
 * Get contact form configuration and metadata
 * @route GET /api/contact/config
 * @access Public
 */
const getContactConfig = async (req, res, next) => {
  try {
    const config = {
      categories: [
        { value: 'general_inquiry', label: 'General Inquiry', description: 'General questions about our services' },
        { value: 'booking_support', label: 'Booking Support', description: 'Help with reservations and bookings' },
        { value: 'technical_issue', label: 'Technical Issue', description: 'Website or app technical problems' },
        { value: 'complaint', label: 'Complaint', description: 'Service complaints and issues' },
        { value: 'suggestion', label: 'Suggestion', description: 'Feedback and suggestions for improvement' },
        { value: 'partnership', label: 'Partnership', description: 'Business partnership opportunities' },
        { value: 'media_press', label: 'Media & Press', description: 'Press inquiries and media requests' },
        { value: 'billing', label: 'Billing', description: 'Payment and billing related questions' },
        { value: 'cancellation', label: 'Cancellation', description: 'Booking cancellation requests' },
        { value: 'other', label: 'Other', description: 'Other inquiries not listed above' }
      ],
      priorities: [
        { value: 'low', label: 'Low', description: 'Non-urgent inquiry' },
        { value: 'normal', label: 'Normal', description: 'Standard inquiry' },
        { value: 'high', label: 'High', description: 'Important inquiry' },
        { value: 'urgent', label: 'Urgent', description: 'Requires immediate attention' }
      ],
      validation: {
        firstName: {
          required: true,
          maxLength: 50,
          pattern: '^[a-zA-Z\\s]+$'
        },
        lastName: {
          required: true,
          maxLength: 50,
          pattern: '^[a-zA-Z\\s]+$'
        },
        email: {
          required: true,
          pattern: '^\\S+@\\S+\\.\\S+$'
        },
        phone: {
          required: false,
          pattern: '^[\\d\\s\\-\\+\\(\\)]+$'
        },
        subject: {
          required: true,
          maxLength: 200
        },
        message: {
          required: true,
          minLength: 10,
          maxLength: 2000
        },
        consentGiven: {
          required: true,
          mustBeTrue: true
        }
      },
      limits: {
        maxSubmissionsPerHour: 3,
        maxAttachmentSize: 10485760, // 10MB
        allowedFileTypes: ['image/jpeg', 'image/png', 'image/gif', 'application/pdf', 'text/plain']
      },
      responseTimeEstimates: {
        low: '2-3 business days',
        normal: '24-48 hours',
        high: '4-8 hours',
        urgent: '1-2 hours'
      },
      supportHours: {
        timezone: 'UTC',
        weekdays: '09:00-18:00',
        saturday: '10:00-16:00',
        sunday: 'Closed',
        holidays: 'Limited support'
      }
    };

    res.status(200).json({
      success: true,
      message: 'Contact form configuration retrieved successfully',
      data: config
    });
  } catch (error) {
    console.error('Error retrieving contact config:', error);
    next(error);
  }
};

/**
 * Simulate email sending (placeholder function)
 * In production, this would integrate with email service (SendGrid, AWS SES, etc.)
 */
const simulateEmailSend = async (emailData) => {
  // Simulate email sending delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  console.log(`📧 Email sent to ${emailData.to}:`, emailData.subject);
  
  return {
    success: true,
    messageId: `mock_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    timestamp: new Date().toISOString()
  };
};

/**
 * Get estimated response time based on priority
 */
const getEstimatedResponseTime = (priority) => {
  const estimates = {
    low: '2-3 business days',
    normal: '24-48 hours', 
    high: '4-8 hours',
    urgent: '1-2 hours'
  };
  
  return estimates[priority] || estimates.normal;
};

/**
 * Validate file upload (placeholder function)
 */
const validateFileUpload = (file) => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf', 'text/plain'];
  const maxSize = 10 * 1024 * 1024; // 10MB
  
  if (!allowedTypes.includes(file.mimetype)) {
    throw new Error(`File type ${file.mimetype} is not allowed`);
  }
  
  if (file.size > maxSize) {
    throw new Error(`File size ${file.size} exceeds maximum allowed size of ${maxSize} bytes`);
  }
  
  return true;
};

module.exports = {
  submitContact,
  getContactConfig
};