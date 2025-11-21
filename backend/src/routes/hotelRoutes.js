const express = require('express');
const {
  searchHotels,
  getSearchSuggestions
} = require('../controllers/hotelController');

const router = express.Router();

/**
 * @route   GET /api/hotels/search
 * @desc    Search hotels based on various criteria with advanced filtering and sorting
 * @access  Public
 * @params  {
 *   query?: string,                    // Text search query
 *   location?: string,                 // General location search (city, state, country)
 *   city?: string,                     // Specific city filter
 *   country?: string,                  // Specific country filter
 *   
 *   checkIn?: string,                  // Check-in date (YYYY-MM-DD)
 *   checkOut?: string,                 // Check-out date (YYYY-MM-DD)
 *   guests?: number,                   // Number of guests (default: 1)
 *   
 *   minPrice?: number,                 // Minimum price per night
 *   maxPrice?: number,                 // Maximum price per night
 *   starRating?: number|number[],      // Star rating filter (1-5)
 *   minRating?: number,                // Minimum average rating
 *   amenities?: string|string[],       // Required amenities (comma-separated or array)
 *   roomType?: string,                 // Specific room type
 *   
 *   latitude?: number,                 // Latitude for geographic search
 *   longitude?: number,                // Longitude for geographic search
 *   radius?: number,                   // Search radius in km (default: 25)
 *   
 *   sortBy?: string,                   // Sort by: 'relevance'|'price'|'rating'|'popularity'|'distance'|'name'|'newest'
 *   order?: string,                    // Sort order: 'asc'|'desc' (default: 'desc')
 *   page?: number,                     // Page number (default: 1)
 *   limit?: number,                    // Results per page (default: 20, max: 50)
 *   
 *   featured?: boolean,                // Filter featured hotels only
 *   availableOnly?: boolean            // Show only hotels with available rooms (default: true)
 * }
 * @returns {
 *   success: boolean,
 *   message: string,
 *   data: {
 *     hotels: Array<{
 *       _id: string,
 *       name: string,
 *       description: string,
 *       address: {
 *         street: string,
 *         city: string,
 *         state: string,
 *         country: string,
 *         zipCode: string
 *       },
 *       coordinates: {
 *         latitude: number,
 *         longitude: number
 *       },
 *       starRating: number,
 *       averageRating: number,
 *       totalReviews: number,
 *       priceRange: {
 *         min: number,
 *         max: number
 *       },
 *       minPricePerNight: number,
 *       amenities: string[],
 *       images: Array<{
 *         url: string,
 *         alt: string,
 *         isPrimary: boolean,
 *         category: string
 *       }>,
 *       primaryImage: {
 *         url: string,
 *         alt: string,
 *         category: string
 *       } | null,
 *       contact: {
 *         phone: string,
 *         email: string,
 *         website?: string
 *       },
 *       availableRooms: number,
 *       totalRooms: number,
 *       occupancyRate: string,
 *       roomTypes: Array<{
 *         type: string,
 *         description?: string,
 *         amenities: string[],
 *         maxOccupancy: number,
 *         pricePerNight: number,
 *         totalRooms: number,
 *         availableRooms: number
 *       }>,
 *       availableRoomTypes?: Array<RoomType>, // Filtered by guest count if specified
 *       isFeatured: boolean,
 *       popularityScore: number,
 *       tags: string[],
 *       distance?: number,                     // Only present if geographic search
 *       distanceUnit?: string,                 // Only present if geographic search
 *       score?: number                         // Text search relevance score
 *     }>,
 *     pagination: {
 *       currentPage: number,
 *       totalPages: number,
 *       totalCount: number,
 *       limit: number,
 *       hasNextPage: boolean,
 *       hasPrevPage: boolean,
 *       nextPage: number | null,
 *       prevPage: number | null
 *     },
 *     searchMetadata: {
 *       query: string | null,
 *       location: string | null,
 *       city: string | null,
 *       country: string | null,
 *       dateRange: {
 *         checkInDate: string,
 *         checkOutDate: string,
 *         nights: number
 *       } | null,
 *       priceRange: {
 *         min: number | null,
 *         max: number | null
 *       },
 *       filters: {
 *         starRating: number[] | null,
 *         minRating: number | null,
 *         amenities: string[] | null,
 *         roomType: string | null,
 *         guests: number | null,
 *         featured: boolean | null
 *       },
 *       geographic: {
 *         center: {
 *           latitude: number,
 *           longitude: number
 *         },
 *         radius: number,
 *         unit: string
 *       } | null
 *     },
 *     sorting: {
 *       sortBy: string,
 *       order: string
 *     },
 *     executionTime: number
 *   }
 * }
 */
router.get('/search', searchHotels);

/**
 * @route   GET /api/hotels/search/suggestions
 * @desc    Get search suggestions for autocomplete functionality
 * @access  Public
 * @params  {
 *   query: string,                     // Search query (minimum 2 characters)
 *   limit?: number,                    // Maximum suggestions to return (default: 10, max: 20)
 *   type?: string                      // Suggestion type: 'all'|'hotels'|'cities' (default: 'all')
 * }
 * @returns {
 *   success: boolean,
 *   message: string,
 *   data: {
 *     suggestions: Array<{
 *       type: 'hotel'|'city',
 *       value: string,                   // Hotel name or city name
 *       subtitle: string,                // Additional info (location for hotels, country + hotel count for cities)
 *       rating?: number,                 // For hotels: average rating
 *       starRating?: number,             // For hotels: star rating
 *       id?: string,                     // For hotels: hotel ID
 *       hotelCount?: number,             // For cities: number of hotels
 *       avgRating?: string               // For cities: average rating of hotels in city
 *     }>,
 *     query: string,
 *     totalSuggestions: number
 *   }
 * }
 */
router.get('/search/suggestions', getSearchSuggestions);

module.exports = router;