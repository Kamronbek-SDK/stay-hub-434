const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true,
    maxlength: [50, 'First name cannot exceed 50 characters'],
    match: [/^[a-zA-Z\s]+$/, 'First name can only contain letters and spaces']
  },
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true,
    maxlength: [50, 'Last name cannot exceed 50 characters'],
    match: [/^[a-zA-Z\s]+$/, 'Last name can only contain letters and spaces']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address']
  },
  phone: {
    type: String,
    trim: true,
    match: [/^[\d\s\-\+\(\)]+$/, 'Please provide a valid phone number']
  },
  subject: {
    type: String,
    required: [true, 'Subject is required'],
    trim: true,
    maxlength: [200, 'Subject cannot exceed 200 characters']
  },
  message: {
    type: String,
    required: [true, 'Message is required'],
    trim: true,
    maxlength: [2000, 'Message cannot exceed 2000 characters'],
    minlength: [10, 'Message must be at least 10 characters long']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: {
      values: [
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
      ],
      message: 'Please select a valid category'
    }
  },
  priority: {
    type: String,
    enum: ['low', 'normal', 'high', 'urgent'],
    default: 'normal'
  },
  source: {
    type: String,
    enum: ['website', 'mobile_app', 'email', 'phone', 'social_media', 'other'],
    default: 'website'
  },
  userAgent: {
    type: String,
    trim: true
  },
  ipAddress: {
    type: String,
    trim: true,
    match: [/^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$|^(?:[0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$/, 'Invalid IP address format']
  },
  referrer: {
    type: String,
    trim: true
  },
  attachments: [{
    filename: {
      type: String,
      required: [true, 'Attachment filename is required']
    },
    originalName: {
      type: String,
      required: [true, 'Original filename is required']
    },
    mimeType: {
      type: String,
      required: [true, 'MIME type is required']
    },
    size: {
      type: Number,
      required: [true, 'File size is required'],
      max: [10485760, 'File size cannot exceed 10MB'] // 10MB in bytes
    },
    url: {
      type: String,
      required: [true, 'File URL is required']
    },
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  status: {
    type: String,
    enum: ['new', 'in_progress', 'resolved', 'closed', 'spam'],
    default: 'new'
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  tags: [{
    type: String,
    trim: true,
    lowercase: true
  }],
  internalNotes: [{
    note: {
      type: String,
      required: [true, 'Note content is required'],
      trim: true
    },
    addedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Note author is required']
    },
    addedAt: {
      type: Date,
      default: Date.now
    },
    isPrivate: {
      type: Boolean,
      default: true
    }
  }],
  responses: [{
    message: {
      type: String,
      required: [true, 'Response message is required'],
      trim: true
    },
    respondedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Response author is required']
    },
    respondedAt: {
      type: Date,
      default: Date.now
    },
    method: {
      type: String,
      enum: ['email', 'phone', 'sms', 'in_app'],
      default: 'email'
    },
    isPublic: {
      type: Boolean,
      default: true
    }
  }],
  consentGiven: {
    type: Boolean,
    required: [true, 'Privacy consent is required'],
    validate: {
      validator: function(value) {
        return value === true;
      },
      message: 'You must agree to the privacy policy to submit the contact form'
    }
  },
  marketingConsent: {
    type: Boolean,
    default: false
  },
  isSpam: {
    type: Boolean,
    default: false
  },
  spamScore: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  language: {
    type: String,
    default: 'en',
    maxlength: [5, 'Language code cannot exceed 5 characters']
  },
  timezone: {
    type: String,
    default: 'UTC'
  },
  resolvedAt: {
    type: Date
  },
  firstResponseAt: {
    type: Date
  },
  lastActivityAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for full name
contactSchema.virtual('fullName').get(function() {
  return `${this.firstName} ${this.lastName}`;
});

// Virtual for response time (time to first response)
contactSchema.virtual('responseTime').get(function() {
  if (!this.firstResponseAt || !this.createdAt) return null;
  return Math.round((this.firstResponseAt - this.createdAt) / (1000 * 60 * 60)); // hours
});

// Virtual for resolution time
contactSchema.virtual('resolutionTime').get(function() {
  if (!this.resolvedAt || !this.createdAt) return null;
  return Math.round((this.resolvedAt - this.createdAt) / (1000 * 60 * 60)); // hours
});

// Virtual for total responses count
contactSchema.virtual('totalResponses').get(function() {
  return this.responses ? this.responses.length : 0;
});

// Virtual for is overdue (more than 24 hours without response for urgent, 72 hours for others)
contactSchema.virtual('isOverdue').get(function() {
  if (this.status === 'resolved' || this.status === 'closed') return false;
  
  const now = new Date();
  const hoursLimit = this.priority === 'urgent' ? 24 : this.priority === 'high' ? 48 : 72;
  const deadline = new Date(this.lastActivityAt.getTime() + (hoursLimit * 60 * 60 * 1000));
  
  return now > deadline;
});

// Index for efficient queries
contactSchema.index({ email: 1, createdAt: -1 });
contactSchema.index({ status: 1, priority: 1, createdAt: -1 });
contactSchema.index({ category: 1, status: 1 });
contactSchema.index({ assignedTo: 1, status: 1 });
contactSchema.index({ createdAt: -1 });
contactSchema.index({ lastActivityAt: -1 });

// Text index for searching
contactSchema.index({
  firstName: 'text',
  lastName: 'text',
  email: 'text',
  subject: 'text',
  message: 'text'
}, {
  weights: {
    subject: 10,
    email: 8,
    firstName: 6,
    lastName: 6,
    message: 4
  },
  name: 'contact_search_index'
});

// Pre-save middleware to update lastActivityAt and calculate spam score
contactSchema.pre('save', function(next) {
  // Update lastActivityAt if responses or notes are added
  if (this.isModified('responses') || this.isModified('internalNotes')) {
    this.lastActivityAt = new Date();
  }
  
  // Set firstResponseAt if this is the first response
  if (this.isModified('responses') && this.responses.length === 1 && !this.firstResponseAt) {
    this.firstResponseAt = this.responses[0].respondedAt;
  }
  
  // Set resolvedAt when status changes to resolved
  if (this.isModified('status') && this.status === 'resolved' && !this.resolvedAt) {
    this.resolvedAt = new Date();
  }
  
  // Basic spam detection (simplified)
  if (this.isNew) {
    this.spamScore = this.calculateSpamScore();
    this.isSpam = this.spamScore > 70;
    
    if (this.isSpam) {
      this.status = 'spam';
    }
  }
  
  next();
});

// Method to calculate basic spam score
contactSchema.methods.calculateSpamScore = function() {
  let score = 0;
  
  // Check for suspicious patterns in message
  const message = this.message.toLowerCase();
  const spamKeywords = ['viagra', 'casino', 'lottery', 'winner', 'congratulations', 'million', 'inheritance'];
  const suspiciousPatterns = [/http[s]?:\/\//, /www\./g, /@[^\s]+\.(com|org|net)/g];
  
  // Keyword check
  spamKeywords.forEach(keyword => {
    if (message.includes(keyword)) score += 15;
  });
  
  // Pattern check
  suspiciousPatterns.forEach(pattern => {
    const matches = message.match(pattern);
    if (matches) score += matches.length * 10;
  });
  
  // Check for excessive uppercase
  const uppercaseRatio = (this.message.match(/[A-Z]/g) || []).length / this.message.length;
  if (uppercaseRatio > 0.3) score += 20;
  
  // Check for very short or very long messages
  if (this.message.length < 20) score += 10;
  if (this.message.length > 1500) score += 15;
  
  // Check for suspicious email domains
  const suspiciousDomains = ['temp-mail', 'guerrillamail', '10minutemail'];
  if (suspiciousDomains.some(domain => this.email.includes(domain))) {
    score += 25;
  }
  
  return Math.min(100, score);
};

// Method to add internal note
contactSchema.methods.addInternalNote = function(note, userId, isPrivate = true) {
  this.internalNotes.push({
    note,
    addedBy: userId,
    addedAt: new Date(),
    isPrivate
  });
  this.lastActivityAt = new Date();
  return this.save();
};

// Method to add response
contactSchema.methods.addResponse = function(message, userId, method = 'email', isPublic = true) {
  this.responses.push({
    message,
    respondedBy: userId,
    respondedAt: new Date(),
    method,
    isPublic
  });
  
  // Set firstResponseAt if this is the first response
  if (this.responses.length === 1) {
    this.firstResponseAt = new Date();
  }
  
  this.lastActivityAt = new Date();
  
  // Auto-update status if it's new
  if (this.status === 'new') {
    this.status = 'in_progress';
  }
  
  return this.save();
};

module.exports = mongoose.model('Contact', contactSchema);