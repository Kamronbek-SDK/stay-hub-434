import React from 'react';
import HotelCard from '../components/HotelCard';
import Pagination from '../components/Pagination';
import Filters from '../components/Filters';
import { Search, Grid, List, SlidersHorizontal } from 'lucide-react';

const HotelListings = () => {
  const [hotels, setHotels] = React.useState([]);
  const [filteredHotels, setFilteredHotels] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [viewMode, setViewMode] = React.useState('grid'); // 'grid' or 'list'
  const [sortBy, setSortBy] = React.useState('recommended');
  const [currentPage, setCurrentPage] = React.useState(1);
  const [filters, setFilters] = React.useState({
    priceRange: [0, 500],
    rating: 0,
    location: '',
    amenities: [],
    hotelType: ''
  });

  const itemsPerPage = 12;

  // Mock hotel data
  const mockHotels = [
    {
      id: 1,
      name: 'Hyatt Regency Tashkent',
      location: 'Tashkent City Center',
      price: 180,
      originalPrice: 220,
      rating: 4.8,
      reviewCount: 1247,
      amenities: ['WiFi', 'Parking', 'Restaurant', 'Gym', 'Spa'],
      availability: 'available',
      discount: 18,
      description: 'Luxury hotel in the heart of Tashkent with modern amenities and exceptional service.'
    },
    {
      id: 2,
      name: 'Bakhtiyor Hotel Samarkand',
      location: 'Near Registan Square',
      price: 95,
      originalPrice: 120,
      rating: 4.6,
      reviewCount: 892,
      amenities: ['WiFi', 'Restaurant', 'Parking'],
      availability: 'limited',
      discount: 21,
      description: 'Traditional Uzbek hospitality with stunning views of historical monuments.'
    },
    {
      id: 3,
      name: 'Khiva Palace Hotel',
      location: 'Ichan Kala, Khiva',
      price: 110,
      originalPrice: 135,
      rating: 4.7,
      reviewCount: 634,
      amenities: ['WiFi', 'Parking', 'Spa', 'Restaurant'],
      availability: 'available',
      discount: 15,
      description: 'Historic charm meets modern comfort in the ancient city of Khiva.'
    },
    {
      id: 4,
      name: 'Bukhara Grand Hotel',
      location: 'Historic Bukhara',
      price: 85,
      originalPrice: 105,
      rating: 4.5,
      reviewCount: 756,
      amenities: ['WiFi', 'Restaurant', 'Parking'],
      availability: 'available',
      discount: 19,
      description: 'Experience the magic of Bukhara with authentic local architecture.'
    },
    {
      id: 5,
      name: 'International Hotel Tashkent',
      location: 'Tashkent Business District',
      price: 150,
      rating: 4.4,
      reviewCount: 523,
      amenities: ['WiFi', 'Gym', 'Restaurant', 'Parking'],
      availability: 'available',
      description: 'Modern business hotel with excellent conference facilities.'
    },
    {
      id: 6,
      name: 'Samarkand Plaza Hotel',
      location: 'Samarkand Center',
      price: 125,
      rating: 4.3,
      reviewCount: 445,
      amenities: ['WiFi', 'Restaurant', 'Spa'],
      availability: 'limited',
      description: 'Comfortable accommodation near major historical sites.'
    },
    {
      id: 7,
      name: 'Fergana Valley Resort',
      location: 'Fergana',
      price: 75,
      rating: 4.2,
      reviewCount: 312,
      amenities: ['WiFi', 'Parking', 'Restaurant'],
      availability: 'available',
      description: 'Peaceful resort in the beautiful Fergana Valley.'
    },
    {
      id: 8,
      name: 'Nukus City Hotel',
      location: 'Nukus Center',
      price: 65,
      rating: 4.0,
      reviewCount: 287,
      amenities: ['WiFi', 'Restaurant'],
      availability: 'available',
      description: 'Comfortable stay in the capital of Karakalpakstan.'
    }
  ];

  React.useEffect(() => {
    const fetchHotels = async () => {
      setLoading(true);
      try {
        // TODO: Connect to the backend API when ready
        // const response = await fetch('http://localhost:8000/api/hotels');
        // const data = await response.json();
        // setHotels(data);

        // Using mock data for now
        setTimeout(() => {
          setHotels(mockHotels);
          setFilteredHotels(mockHotels);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Failed to fetch hotels:', error);
        setLoading(false);
      }
    };

    fetchHotels();
  }, []);

  React.useEffect(() => {
    let filtered = [...hotels];

    // Apply filters
    if (filters.location) {
      filtered = filtered.filter(hotel => 
        hotel.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    if (filters.rating > 0) {
      filtered = filtered.filter(hotel => hotel.rating >= filters.rating);
    }

    if (filters.priceRange) {
      filtered = filtered.filter(hotel => 
        hotel.price >= filters.priceRange[0] && hotel.price <= filters.priceRange[1]
      );
    }

    if (filters.amenities && filters.amenities.length > 0) {
      filtered = filtered.filter(hotel =>
        filters.amenities.every(amenity => 
          hotel.amenities && hotel.amenities.some(hotelAmenity => 
            hotelAmenity.toLowerCase().includes(amenity.toLowerCase())
          )
        )
      );
    }

    // Apply sorting
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'reviews':
        filtered.sort((a, b) => (b.reviewCount || 0) - (a.reviewCount || 0));
        break;
      default:
        // Keep original order for 'recommended'
        break;
    }

    setFilteredHotels(filtered);
    setCurrentPage(1); // Reset to first page when filters change
  }, [hotels, filters, sortBy]);

  const totalPages = Math.ceil(filteredHotels.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentHotels = filteredHotels.slice(startIndex, endIndex);

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading hotels...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Hotels in Uzbekistan
          </h1>
          <p className="text-lg text-gray-600">
            Discover {filteredHotels.length} amazing hotels across Uzbekistan
          </p>
        </div>

        <div className="lg:grid lg:grid-cols-4 lg:gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Filters filters={filters} onFiltersChange={handleFiltersChange} />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Controls Bar */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-600">
                    {filteredHotels.length} hotels found
                  </span>
                </div>

                <div className="flex items-center space-x-4">
                  {/* Sort Dropdown */}
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="recommended">Recommended</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                    <option value="reviews">Most Reviewed</option>
                  </select>

                  {/* View Mode Toggle */}
                  <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 ${
                        viewMode === 'grid'
                          ? 'bg-blue-600 text-white'
                          : 'bg-white text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <Grid className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 ${
                        viewMode === 'list'
                          ? 'bg-blue-600 text-white'
                          : 'bg-white text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <List className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Hotels Grid/List */}
            {currentHotels.length > 0 ? (
              <>
                <div className={`${
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'
                    : 'space-y-6'
                }`}>
                  {currentHotels.map((hotel) => (
                    <HotelCard key={hotel.id} hotel={hotel} />
                  ))}
                </div>

                {/* Pagination */}
                <div className="mt-8">
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    totalItems={filteredHotels.length}
                    itemsPerPage={itemsPerPage}
                    onPageChange={handlePageChange}
                  />
                </div>
              </>
            ) : (
              <div className="text-center py-12">
                <Search className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  No hotels found
                </h3>
                <p className="text-gray-600 mb-6">
                  Try adjusting your filters or search criteria
                </p>
                <button
                  onClick={() => setFilters({
                    priceRange: [0, 500],
                    rating: 0,
                    location: '',
                    amenities: [],
                    hotelType: ''
                  })}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelListings;