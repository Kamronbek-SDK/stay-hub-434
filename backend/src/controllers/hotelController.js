const Hotel = require('../models/Hotel');
const mongoose = require('mongoose');

/**
 * Search hotels based on various criteria
 * @route GET /api/hotels/search
 * @access Public
 */
const searchHotels = async (req, res, next) => {
  try {
    const {
      // Search parameters
      query,
      location,
      city,
      country,
      
      // Date parameters
      checkIn,
      checkOut,
      guests = 1,
      
      // Filter parameters
      minPrice,
      maxPrice,
      starRating,
      minRating,
      amenities,
      roomType,
      
      // Location-based search
      latitude,
      longitude,
      radius = 25,
      
      // Sorting and pagination
      sortBy = 'relevance',
      order = 'desc',
      page = 1,
      limit = 20,
      
      // Additional filters
      featured,
      availableOnly = true
    } = req.query;

    // Build the main filter object
    const filter = { isActive: true };
    const aggregationPipeline = [];

    // Text search
    if (query) {
      filter.$text = { $search: query };
    }

    // Location filters
    if (city) {
      filter['address.city'] = new RegExp(city.trim(), 'i');
    }
    
    if (country) {
      filter['address.country'] = new RegExp(country.trim(), 'i');
    }
    
    if (location) {
      // Search in multiple location fields
      filter.$or = [
        { 'address.city': new RegExp(location.trim(), 'i') },
        { 'address.state': new RegExp(location.trim(), 'i') },
        { 'address.country': new RegExp(location.trim(), 'i') }
      ];
    }

    // Geographic proximity search
    let geoFilter = null;
    if (latitude && longitude) {
      const lat = parseFloat(latitude);
      const lng = parseFloat(longitude);
      const radiusInKm = parseFloat(radius);
      
      if (!isNaN(lat) && !isNaN(lng) && lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180) {
        // Calculate bounding box for efficiency
        const radiusInDegrees = radiusInKm / 111; // Approximate km to degrees conversion
        
        geoFilter = {
          'coordinates.latitude': {
            $gte: lat - radiusInDegrees,
            $lte: lat + radiusInDegrees
          },
          'coordinates.longitude': {
            $gte: lng - radiusInDegrees,
            $lte: lng + radiusInDegrees
          }
        };
        
        Object.assign(filter, geoFilter);
      }
    }

    // Price range filter
    if (minPrice || maxPrice) {
      const priceFilter = {};
      
      if (minPrice) {
        priceFilter['priceRange.max'] = { $gte: parseInt(minPrice) };
      }
      
      if (maxPrice) {
        priceFilter['priceRange.min'] = { $lte: parseInt(maxPrice) };
      }
      
      Object.assign(filter, priceFilter);
    }

    // Star rating filter
    if (starRating) {
      const ratings = Array.isArray(starRating) ? starRating.map(Number) : [parseInt(starRating)];
      filter.starRating = { $in: ratings };
    }

    // Minimum rating filter
    if (minRating) {
      filter.averageRating = { $gte: parseFloat(minRating) };
    }

    // Amenities filter
    if (amenities) {
      const amenitiesArray = Array.isArray(amenities) ? amenities : amenities.split(',').map(a => a.trim());
      filter.amenities = { $in: amenitiesArray };
    }

    // Room type filter
    if (roomType) {
      filter['roomTypes.type'] = roomType;
    }

    // Featured hotels filter
    if (featured === 'true') {
      filter.isFeatured = true;
    }

    // Availability filter
    if (availableOnly === 'true') {
      filter.availableRooms = { $gt: 0 };
    }

    // Guest capacity filter (if provided)
    if (guests && parseInt(guests) > 1) {
      filter['roomTypes.maxOccupancy'] = { $gte: parseInt(guests) };
    }

    // Date-based availability (placeholder logic)
    let dateFilter = null;
    if (checkIn && checkOut) {
      const checkInDate = new Date(checkIn);
      const checkOutDate = new Date(checkOut);
      
      if (!isNaN(checkInDate.getTime()) && !isNaN(checkOutDate.getTime()) && checkOutDate > checkInDate) {
        // In a real application, this would check actual bookings/reservations
        // For now, we'll just ensure the hotel has available rooms
        dateFilter = {
          checkInDate: checkInDate,
          checkOutDate: checkOutDate,
          nights: Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24))
        };
      }
    }

    // Pagination setup
    const pageNumber = Math.max(1, parseInt(page));
    const limitNumber = Math.min(50, Math.max(1, parseInt(limit)));
    const skip = (pageNumber - 1) * limitNumber;

    // Build sort object
    let sortObj = {};
    const sortOrder = order.toLowerCase() === 'asc' ? 1 : -1;
    
    switch (sortBy) {
      case 'price':
        sortObj = { 'priceRange.min': sortOrder };
        break;
      case 'rating':
        sortObj = { averageRating: sortOrder, totalReviews: -1 };
        break;
      case 'popularity':
        sortObj = { popularityScore: sortOrder, averageRating: -1 };
        break;
      case 'distance':
        if (geoFilter) {
          // For distance sorting, we'll use a simple approximation
          // In production, you'd use MongoDB's geospatial queries
          sortObj = { popularityScore: -1 }; // Fallback to popularity
        } else {
          sortObj = { averageRating: -1 };
        }
        break;
      case 'name':
        sortObj = { name: sortOrder };
        break;
      case 'newest':
        sortObj = { createdAt: sortOrder };
        break;
      case 'relevance':
      default:
        if (query) {
          sortObj = { score: { $meta: 'textScore' }, popularityScore: -1, averageRating: -1 };
        } else {
          sortObj = { popularityScore: -1, averageRating: -1, totalReviews: -1 };
        }
        break;
    }

    // Execute search query
    const searchQuery = Hotel.find(filter)
      .select({
        name: 1,
        description: 1,
        address: 1,
        coordinates: 1,
        starRating: 1,
        averageRating: 1,
        totalReviews: 1,
        priceRange: 1,
        amenities: 1,
        images: { $slice: 3 }, // Limit images for performance
        contact: 1,
        availableRooms: 1,
        totalRooms: 1,
        roomTypes: 1,
        isFeatured: 1,
        popularityScore: 1,
        tags: 1,
        ...(query && { score: { $meta: 'textScore' } })
      })
      .sort(sortObj)
      .skip(skip)
      .limit(limitNumber)
      .lean();

    // Execute count query for pagination
    const countQuery = Hotel.countDocuments(filter);

    // Execute both queries in parallel
    const [hotels, totalCount] = await Promise.all([searchQuery, countQuery]);

    // Post-process results
    const processedHotels = hotels.map(hotel => {
      const processed = { ...hotel };
      
      // Add primary image
      processed.primaryImage = hotel.images?.find(img => img.isPrimary) || hotel.images?.[0] || null;
      
      // Calculate minimum price per night from room types
      if (hotel.roomTypes && hotel.roomTypes.length > 0) {
        processed.minPricePerNight = Math.min(...hotel.roomTypes.map(room => room.pricePerNight));
      } else {
        processed.minPricePerNight = hotel.priceRange?.min || 0;
      }
      
      // Add distance if geographic search was performed
      if (latitude && longitude && hotel.coordinates) {
        processed.distance = calculateDistance(
          parseFloat(latitude),
          parseFloat(longitude),
          hotel.coordinates.latitude,
          hotel.coordinates.longitude
        );
        processed.distanceUnit = 'km';
      }
      
      // Add occupancy rate
      processed.occupancyRate = hotel.totalRooms > 0 ? 
        ((hotel.totalRooms - hotel.availableRooms) / hotel.totalRooms * 100).toFixed(2) : '0.00';
      
      // Filter room types based on guest capacity if specified
      if (guests && parseInt(guests) > 1 && processed.roomTypes) {
        processed.availableRoomTypes = processed.roomTypes.filter(
          room => room.maxOccupancy >= parseInt(guests) && room.availableRooms > 0
        );
      }
      
      return processed;
    });

    // Calculate pagination info
    const totalPages = Math.ceil(totalCount / limitNumber);
    const hasNextPage = pageNumber < totalPages;
    const hasPrevPage = pageNumber > 1;

    // Build search metadata
    const searchMetadata = {
      query: query || null,
      location: location || null,
      city: city || null,
      country: country || null,
      dateRange: dateFilter,
      priceRange: {
        min: minPrice ? parseInt(minPrice) : null,
        max: maxPrice ? parseInt(maxPrice) : null
      },
      filters: {
        starRating: starRating || null,
        minRating: minRating ? parseFloat(minRating) : null,
        amenities: amenities || null,
        roomType: roomType || null,
        guests: guests ? parseInt(guests) : null,
        featured: featured === 'true' || null
      },
      geographic: latitude && longitude ? {
        center: { latitude: parseFloat(latitude), longitude: parseFloat(longitude) },
        radius: parseFloat(radius),
        unit: 'km'
      } : null
    };

    // Build response
    const response = {
      success: true,
      message: `Found ${totalCount} hotels matching your search criteria`,
      data: {
        hotels: processedHotels,
        pagination: {
          currentPage: pageNumber,
          totalPages,
          totalCount,
          limit: limitNumber,
          hasNextPage,
          hasPrevPage,
          nextPage: hasNextPage ? pageNumber + 1 : null,
          prevPage: hasPrevPage ? pageNumber - 1 : null
        },
        searchMetadata,
        sorting: {
          sortBy,
          order
        },
        executionTime: Date.now() // Would be calculated properly in production
      }
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Error searching hotels:', error);
    next(error);
  }
};

/**
 * Get search suggestions based on partial query
 * @route GET /api/hotels/search/suggestions
 * @access Public
 */
const getSearchSuggestions = async (req, res, next) => {
  try {
    const { query, limit = 10, type = 'all' } = req.query;

    if (!query || query.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Query must be at least 2 characters long'
      });
    }

    const suggestions = [];
    const queryRegex = new RegExp(query.trim(), 'i');
    const limitNum = Math.min(20, parseInt(limit));

    // Hotel name suggestions
    if (type === 'all' || type === 'hotels') {
      const hotelSuggestions = await Hotel.find({
        isActive: true,
        name: queryRegex
      })
      .select('name averageRating starRating address.city address.country')
      .limit(limitNum)
      .lean();

      suggestions.push(...hotelSuggestions.map(hotel => ({
        type: 'hotel',
        value: hotel.name,
        subtitle: `${hotel.address.city}, ${hotel.address.country}`,
        rating: hotel.averageRating,
        starRating: hotel.starRating,
        id: hotel._id
      })));
    }

    // City suggestions
    if (type === 'all' || type === 'cities') {
      const citySuggestions = await Hotel.aggregate([
        {
          $match: {
            isActive: true,
            'address.city': queryRegex
          }
        },
        {
          $group: {
            _id: {
              city: '$address.city',
              country: '$address.country'
            },
            hotelCount: { $sum: 1 },
            avgRating: { $avg: '$averageRating' }
          }
        },
        {
          $sort: { hotelCount: -1 }
        },
        {
          $limit: limitNum
        }
      ]);

      suggestions.push(...citySuggestions.map(city => ({
        type: 'city',
        value: city._id.city,
        subtitle: `${city._id.country} (${city.hotelCount} hotels)`,
        hotelCount: city.hotelCount,
        avgRating: city.avgRating?.toFixed(1)
      })));
    }

    // Sort suggestions by relevance (exact matches first, then by hotel count/rating)
    suggestions.sort((a, b) => {
      const queryLower = query.toLowerCase();
      const aStartsWith = a.value.toLowerCase().startsWith(queryLower);
      const bStartsWith = b.value.toLowerCase().startsWith(queryLower);
      
      if (aStartsWith && !bStartsWith) return -1;
      if (!aStartsWith && bStartsWith) return 1;
      
      // Secondary sort by hotel count for cities or rating for hotels
      if (a.type === 'city' && b.type === 'city') {
        return b.hotelCount - a.hotelCount;
      }
      if (a.type === 'hotel' && b.type === 'hotel') {
        return (b.rating || 0) - (a.rating || 0);
      }
      
      return 0;
    });

    res.status(200).json({
      success: true,
      message: 'Search suggestions retrieved successfully',
      data: {
        suggestions: suggestions.slice(0, limitNum),
        query: query.trim(),
        totalSuggestions: suggestions.length
      }
    });
  } catch (error) {
    console.error('Error getting search suggestions:', error);
    next(error);
  }
};

/**
 * Calculate distance between two coordinates using Haversine formula
 * @param {number} lat1 - Latitude of first point
 * @param {number} lon1 - Longitude of first point
 * @param {number} lat2 - Latitude of second point
 * @param {number} lon2 - Longitude of second point
 * @returns {number} Distance in kilometers
 */
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in kilometers
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return parseFloat((R * c).toFixed(2));
};

/**
 * Convert degrees to radians
 * @param {number} degrees 
 * @returns {number} Radians
 */
const toRadians = (degrees) => {
  return degrees * (Math.PI / 180);
};

module.exports = {
  searchHotels,
  getSearchSuggestions
};