const express = require('express');
const {
  submitContact,
  getContactConfig
} = require('../controllers/contactController');

const router = express.Router();

/**
 * @route   POST /api/contact
 * @desc    Submit a new contact form message with comprehensive validation and spam detection
 * @access  Public
 * @body    {
 *   firstName: string,              // Required: First name (max 50 chars, letters only)
 *   lastName: string,               // Required: Last name (max 50 chars, letters only)
 *   email: string,                  // Required: Valid email address
 *   phone?: string,                 // Optional: Phone number
 *   subject: string,                // Required: Message subject (max 200 chars)
 *   message: string,                // Required: Message content (10-2000 chars)
 *   category: string,               // Required: One of predefined categories
 *   priority?: string,              // Optional: 'low'|'normal'|'high'|'urgent' (default: 'normal')
 *   source?: string,                // Optional: 'website'|'mobile_app'|'email'|'phone'|'social_media'|'other'
 *   consentGiven: boolean,          // Required: Must be true for privacy compliance
 *   marketingConsent?: boolean,     // Optional: Consent for marketing communications (default: false)
 *   language?: string,              // Optional: Language preference (default: 'en')
 *   timezone?: string               // Optional: User's timezone (default: 'UTC')
 * }
 * @returns {
 *   success: boolean,
 *   message: string,
 *   data: {
 *     _id: string,                   // Contact submission ID
 *     referenceNumber: string,       // Human-readable reference number
 *     fullName: string,              // Combined first and last name
 *     email: string,                 // Submitter's email
 *     subject: string,               // Message subject
 *     category: string,              // Selected category
 *     priority: string,              // Assigned priority (may be auto-elevated)
 *     status: string,                // Current status ('new'|'in_progress'|'resolved'|'closed'|'spam')
 *     isSpam: boolean,               // Whether message was flagged as spam
 *     autoResponse: string,          // Auto-response message sent to user
 *     estimatedResponseTime: string, // Expected response timeframe
 *     submittedAt: string            // Submission timestamp
 *   }
 * }
 * @errors {
 *   400: {
 *     success: false,
 *     message: string,
 *     missingFields?: string[],      // List of missing required fields
 *     validCategories?: string[],    // Valid category options if invalid category provided
 *     validPriorities?: string[],    // Valid priority options if invalid priority provided
 *     errors?: Array<{               // Validation errors
 *       field: string,
 *       message: string
 *     }>
 *   },
 *   409: {
 *     success: false,
 *     message: 'A similar message has already been submitted recently',
 *     existingSubmissionId: string
 *   },
 *   429: {
 *     success: false,
 *     message: 'Too many submissions. Please wait before submitting again.',
 *     retryAfter: string
 *   }
 * }
 */
router.post('/', submitContact);

/**
 * @route   GET /api/contact/config
 * @desc    Get contact form configuration including categories, validation rules, and limits
 * @access  Public
 * @returns {
 *   success: boolean,
 *   message: string,
 *   data: {
 *     categories: Array<{
 *       value: string,               // Category identifier
 *       label: string,               // Display name
 *       description: string          // Category description
 *     }>,
 *     priorities: Array<{
 *       value: string,               // Priority level
 *       label: string,               // Display name  
 *       description: string          // Priority description
 *     }>,
 *     validation: {
 *       [fieldName]: {
 *         required: boolean,
 *         maxLength?: number,
 *         minLength?: number,
 *         pattern?: string,
 *         mustBeTrue?: boolean
 *       }
 *     },
 *     limits: {
 *       maxSubmissionsPerHour: number,
 *       maxAttachmentSize: number,   // In bytes
 *       allowedFileTypes: string[]   // MIME types
 *     },
 *     responseTimeEstimates: {
 *       [priority]: string           // Expected response time for each priority
 *     },
 *     supportHours: {
 *       timezone: string,
 *       weekdays: string,
 *       saturday: string,
 *       sunday: string,
 *       holidays: string
 *     }
 *   }
 * }
 */
router.get('/config', getContactConfig);

module.exports = router;