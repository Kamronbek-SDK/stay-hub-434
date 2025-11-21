const mongoose = require('mongoose');

const hotelSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Hotel name is required'],
    trim: true,
    maxlength: [100, 'Hotel name cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Hotel description is required'],
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  address: {
    street: {
      type: String,
      required: [true, 'Street address is required']
    },
    city: {
      type: String,
      required: [true, 'City is required']
    },
    state: {
      type: String,
      required: [true, 'State is required']
    },
    country: {
      type: String,
      required: [true, 'Country is required']
    },
    zipCode: {
      type: String,
      required: [true, 'Zip code is required']
    }
  },
  coordinates: {
    latitude: {
      type: Number,
      required: [true, 'Latitude is required'],
      min: [-90, 'Latitude must be between -90 and 90'],
      max: [90, 'Latitude must be between -90 and 90']
    },
    longitude: {
      type: Number,
      required: [true, 'Longitude is required'],
      min: [-180, 'Longitude must be between -180 and 180'],
      max: [180, 'Longitude must be between -180 and 180']
    }
  },
  rating: {
    type: Number,
    min: [1, 'Rating must be at least 1'],
    max: [5, 'Rating cannot exceed 5'],
    default: 1
  },
  starRating: {
    type: Number,
    min: [1, 'Star rating must be at least 1'],
    max: [5, 'Star rating cannot exceed 5'],
    required: [true, 'Star rating is required']
  },
  priceRange: {
    min: {
      type: Number,
      required: [true, 'Minimum price is required'],
      min: [0, 'Price cannot be negative']
    },
    max: {
      type: Number,
      required: [true, 'Maximum price is required'],
      min: [0, 'Price cannot be negative']
    }
  },
  amenities: [{
    type: String,
    enum: [
      'WiFi',
      'Pool',
      'Gym',
      'Spa',
      'Restaurant',
      'Bar',
      'Room Service',
      'Concierge',
      'Valet Parking',
      'Business Center',
      'Pet Friendly',
      'Airport Shuttle',
      'Beach Access',
      'Conference Rooms',
      'Air Conditioning',
      'Heating',
      'Laundry Service',
      '24/7 Front Desk',
      'Kitchen',
      'Balcony',
      'Ocean View',
      'Mountain View',
      'City View'
    ]
  }],
  images: [{
    url: {
      type: String,
      required: [true, 'Image URL is required']
    },
    alt: {
      type: String,
      default: 'Hotel image'
    },
    isPrimary: {
      type: Boolean,
      default: false
    },
    category: {
      type: String,
      enum: ['exterior', 'lobby', 'room', 'amenity', 'dining', 'other'],
      default: 'other'
    }
  }],
  contact: {
    phone: {
      type: String,
      required: [true, 'Phone number is required']
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email']
    },
    website: {
      type: String,
      match: [/^https?:\/\/.+/, 'Please provide a valid website URL']
    }
  },
  totalRooms: {
    type: Number,
    required: [true, 'Total rooms count is required'],
    min: [1, 'Hotel must have at least 1 room']
  },
  availableRooms: {
    type: Number,
    required: [true, 'Available rooms count is required'],
    min: [0, 'Available rooms cannot be negative']
  },
  roomTypes: [{
    type: {
      type: String,
      required: [true, 'Room type is required'],
      enum: ['Standard', 'Deluxe', 'Suite', 'Executive', 'Presidential']
    },
    description: String,
    amenities: [String],
    maxOccupancy: {
      type: Number,
      required: [true, 'Max occupancy is required'],
      min: [1, 'Max occupancy must be at least 1']
    },
    pricePerNight: {
      type: Number,
      required: [true, 'Price per night is required'],
      min: [0, 'Price cannot be negative']
    },
    totalRooms: {
      type: Number,
      required: [true, 'Total rooms of this type is required'],
      min: [0, 'Total rooms cannot be negative']
    },
    availableRooms: {
      type: Number,
      required: [true, 'Available rooms of this type is required'],
      min: [0, 'Available rooms cannot be negative']
    }
  }],
  checkInTime: {
    type: String,
    required: [true, 'Check-in time is required'],
    match: [/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Please provide time in HH:MM format']
  },
  checkOutTime: {
    type: String,
    required: [true, 'Check-out time is required'],
    match: [/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Please provide time in HH:MM format']
  },
  policies: {
    cancellationPolicy: {
      type: String,
      default: 'Free cancellation up to 24 hours before check-in'
    },
    petPolicy: {
      type: String,
      default: 'Pets not allowed'
    },
    smokingPolicy: {
      type: String,
      default: 'Non-smoking property'
    },
    childPolicy: {
      type: String,
      default: 'Children are welcome'
    }
  },
  nearbyAttractions: [{
    name: {
      type: String,
      required: [true, 'Attraction name is required']
    },
    distance: {
      type: Number,
      required: [true, 'Distance is required']
    },
    unit: {
      type: String,
      enum: ['km', 'miles'],
      default: 'km'
    },
    category: {
      type: String,
      enum: ['restaurant', 'shopping', 'entertainment', 'landmark', 'transport', 'hospital', 'other'],
      default: 'other'
    }
  }],
  tags: [{
    type: String,
    trim: true
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  reviews: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Review'
  }],
  averageRating: {
    type: Number,
    default: 0,
    min: [0, 'Rating cannot be negative'],
    max: [5, 'Rating cannot exceed 5']
  },
  totalReviews: {
    type: Number,
    default: 0,
    min: [0, 'Total reviews cannot be negative']
  },
  popularityScore: {
    type: Number,
    default: 0,
    min: [0, 'Popularity score cannot be negative']
  },
  lastBookingDate: {
    type: Date
  },
  searchBoostScore: {
    type: Number,
    default: 1,
    min: [0, 'Search boost score cannot be negative']
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for full address
hotelSchema.virtual('fullAddress').get(function() {
  return `${this.address.street}, ${this.address.city}, ${this.address.state} ${this.address.zipCode}, ${this.address.country}`;
});

// Virtual for occupancy rate
hotelSchema.virtual('occupancyRate').get(function() {
  if (this.totalRooms === 0) return 0;
  return ((this.totalRooms - this.availableRooms) / this.totalRooms * 100).toFixed(2);
});

// Virtual for primary image
hotelSchema.virtual('primaryImage').get(function() {
  const primary = this.images.find(img => img.isPrimary);
  return primary || (this.images.length > 0 ? this.images[0] : null);
});

// Virtual for minimum price from room types
hotelSchema.virtual('minPricePerNight').get(function() {
  if (!this.roomTypes || this.roomTypes.length === 0) return this.priceRange.min;
  return Math.min(...this.roomTypes.map(room => room.pricePerNight));
});

// Compound text index for search functionality
hotelSchema.index({ 
  name: 'text', 
  description: 'text', 
  'address.city': 'text',
  'address.state': 'text',
  'address.country': 'text',
  tags: 'text'
}, {
  weights: {
    name: 10,
    'address.city': 8,
    tags: 6,
    description: 4,
    'address.state': 3,
    'address.country': 2
  },
  name: 'hotel_search_index'
});

// Geospatial index for location-based queries
hotelSchema.index({ 
  'coordinates.latitude': 1, 
  'coordinates.longitude': 1 
});

// Index for filtering and sorting
hotelSchema.index({ 
  starRating: 1, 
  averageRating: -1, 
  isActive: 1,
  isFeatured: -1,
  popularityScore: -1
});

// Index for price range queries
hotelSchema.index({ 
  'priceRange.min': 1, 
  'priceRange.max': 1 
});

// Index for location-based queries
hotelSchema.index({ 
  'address.city': 1, 
  'address.country': 1,
  isActive: 1
});

// Index for amenities filtering
hotelSchema.index({ amenities: 1, isActive: 1 });

// Compound index for complex search queries
hotelSchema.index({
  isActive: 1,
  'address.city': 1,
  starRating: 1,
  averageRating: -1,
  popularityScore: -1
});

// Pre-save middleware to update calculated fields
hotelSchema.pre('save', function(next) {
  if (this.roomTypes && this.roomTypes.length > 0) {
    // Calculate total and available rooms from room types
    this.totalRooms = this.roomTypes.reduce((total, room) => total + room.totalRooms, 0);
    this.availableRooms = this.roomTypes.reduce((total, room) => total + room.availableRooms, 0);
    
    // Calculate price range from room types
    const prices = this.roomTypes.map(room => room.pricePerNight);
    this.priceRange.min = Math.min(...prices);
    this.priceRange.max = Math.max(...prices);
  }
  
  // Update popularity score based on various factors
  this.popularityScore = this.calculatePopularityScore();
  
  next();
});

// Method to calculate popularity score
hotelSchema.methods.calculatePopularityScore = function() {
  let score = 0;
  
  // Rating contribution (0-50 points)
  score += (this.averageRating || 0) * 10;
  
  // Review count contribution (0-25 points)
  score += Math.min(this.totalReviews * 0.5, 25);
  
  // Availability contribution (0-15 points)
  const availabilityRatio = this.totalRooms > 0 ? this.availableRooms / this.totalRooms : 0;
  score += availabilityRatio * 15;
  
  // Featured boost (0-10 points)
  if (this.isFeatured) score += 10;
  
  // Recent booking boost (0-10 points)
  if (this.lastBookingDate) {
    const daysSinceLastBooking = (Date.now() - this.lastBookingDate.getTime()) / (1000 * 60 * 60 * 24);
    if (daysSinceLastBooking < 30) {
      score += Math.max(0, 10 - (daysSinceLastBooking / 3));
    }
  }
  
  return Math.round(score);
};

module.exports = mongoose.model('Hotel', hotelSchema);