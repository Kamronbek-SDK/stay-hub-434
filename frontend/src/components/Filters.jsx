import React from 'react';
import { Filter, Star, DollarSign, MapPin, Wifi, Car, Coffee, Users, X } from 'lucide-react';

const Filters = ({ filters, onFiltersChange }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [localFilters, setLocalFilters] = React.useState({
    priceRange: [0, 500],
    rating: 0,
    location: '',
    amenities: [],
    hotelType: '',
    ...filters
  });

  const locations = [
    'All Locations',
    'Tashkent',
    'Samarkand',
    'Bukhara',
    'Khiva',
    'Fergana',
    'Nukus'
  ];

  const hotelTypes = [
    'All Types',
    'Luxury Hotel',
    'Business Hotel',
    'Boutique Hotel',
    'Resort',
    'Guesthouse'
  ];

  const amenitiesList = [
    { id: 'wifi', name: 'WiFi', icon: Wifi },
    { id: 'parking', name: 'Parking', icon: Car },
    { id: 'restaurant', name: 'Restaurant', icon: Coffee },
    { id: 'gym', name: 'Gym', icon: Users },
    { id: 'spa', name: 'Spa', icon: Users },
    { id: 'pool', name: 'Pool', icon: Users }
  ];

  const handleFilterChange = (key, value) => {
    const updatedFilters = {
      ...localFilters,
      [key]: value
    };
    setLocalFilters(updatedFilters);
    onFiltersChange(updatedFilters);
  };

  const handleAmenityToggle = (amenityId) => {
    const currentAmenities = localFilters.amenities || [];
    const updatedAmenities = currentAmenities.includes(amenityId)
      ? currentAmenities.filter(id => id !== amenityId)
      : [...currentAmenities, amenityId];
    
    handleFilterChange('amenities', updatedAmenities);
  };

  const handlePriceRangeChange = (index, value) => {
    const newRange = [...localFilters.priceRange];
    newRange[index] = parseInt(value);
    handleFilterChange('priceRange', newRange);
  };

  const clearFilters = () => {
    const defaultFilters = {
      priceRange: [0, 500],
      rating: 0,
      location: '',
      amenities: [],
      hotelType: ''
    };
    setLocalFilters(defaultFilters);
    onFiltersChange(defaultFilters);
  };

  const activeFiltersCount = Object.values(localFilters).filter(value => {
    if (Array.isArray(value)) return value.length > 0;
    if (typeof value === 'string') return value !== '';
    if (typeof value === 'number') return value > 0;
    return false;
  }).length;

  return (
    <>
      {/* Mobile Filter Button */}
      <div className="lg:hidden mb-6">
        <button
          onClick={() => setIsOpen(true)}
          className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 flex items-center justify-between text-gray-700 hover:border-blue-500 transition-colors"
        >
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5" />
            <span>Filters</span>
            {activeFiltersCount > 0 && (
              <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
                {activeFiltersCount}
              </span>
            )}
          </div>
        </button>
      </div>

      {/* Desktop Filters */}
      <div className="hidden lg:block bg-white rounded-2xl shadow-lg p-6 sticky top-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-800">Filters</h3>
          {activeFiltersCount > 0 && (
            <button
              onClick={clearFilters}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              Clear All
            </button>
          )}
        </div>

        <div className="space-y-6">
          {/* Price Range */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              <DollarSign className="h-4 w-4 inline mr-1" />
              Price Range
            </label>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <input
                  type="number"
                  value={localFilters.priceRange[0]}
                  onChange={(e) => handlePriceRangeChange(0, e.target.value)}
                  className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                  min="0"
                />
                <span className="text-gray-500">-</span>
                <input
                  type="number"
                  value={localFilters.priceRange[1]}
                  onChange={(e) => handlePriceRangeChange(1, e.target.value)}
                  className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                  min="0"
                />
              </div>
              <input
                type="range"
                min="0"
                max="500"
                value={localFilters.priceRange[1]}
                onChange={(e) => handlePriceRangeChange(1, e.target.value)}
                className="w-full"
              />
            </div>
          </div>

          {/* Rating */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Minimum Rating
            </label>
            <div className="space-y-2">
              {[4, 3, 2, 1, 0].map((rating) => (
                <label key={rating} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="rating"
                    value={rating}
                    checked={localFilters.rating === rating}
                    onChange={(e) => handleFilterChange('rating', parseInt(e.target.value))}
                    className="text-blue-600"
                  />
                  <div className="flex items-center space-x-1">
                    {rating === 0 ? (
                      <span className="text-sm text-gray-600">Any rating</span>
                    ) : (
                      <>
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3 w-3 ${
                              i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                            }`}
                          />
                        ))}
                        <span className="text-sm text-gray-600">& up</span>
                      </>
                    )}
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              <MapPin className="h-4 w-4 inline mr-1" />
              Location
            </label>
            <select
              value={localFilters.location}
              onChange={(e) => handleFilterChange('location', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {locations.map((location) => (
                <option key={location} value={location === 'All Locations' ? '' : location}>
                  {location}
                </option>
              ))}
            </select>
          </div>

          {/* Hotel Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Hotel Type
            </label>
            <select
              value={localFilters.hotelType}
              onChange={(e) => handleFilterChange('hotelType', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {hotelTypes.map((type) => (
                <option key={type} value={type === 'All Types' ? '' : type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          {/* Amenities */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Amenities
            </label>
            <div className="space-y-2">
              {amenitiesList.map((amenity) => {
                const Icon = amenity.icon;
                return (
                  <label key={amenity.id} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={localFilters.amenities.includes(amenity.id)}
                      onChange={() => handleAmenityToggle(amenity.id)}
                      className="text-blue-600 rounded"
                    />
                    <Icon className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-700">{amenity.name}</span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Filter Modal */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black bg-opacity-50">
          <div className="absolute inset-y-0 right-0 w-80 bg-white shadow-xl">
            <div className="p-6 h-full overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-800">Filters</h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {/* Mobile filter content (same as desktop) */}
              <div className="space-y-6">
                {/* Same filter content as desktop version */}
                {/* Price Range */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    <DollarSign className="h-4 w-4 inline mr-1" />
                    Price Range
                  </label>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <input
                        type="number"
                        value={localFilters.priceRange[0]}
                        onChange={(e) => handlePriceRangeChange(0, e.target.value)}
                        className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                        min="0"
                      />
                      <span className="text-gray-500">-</span>
                      <input
                        type="number"
                        value={localFilters.priceRange[1]}
                        onChange={(e) => handlePriceRangeChange(1, e.target.value)}
                        className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                        min="0"
                      />
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="500"
                      value={localFilters.priceRange[1]}
                      onChange={(e) => handlePriceRangeChange(1, e.target.value)}
                      className="w-full"
                    />
                  </div>
                </div>

                {/* Other filter sections... */}
              </div>

              <div className="mt-8 flex space-x-3">
                <button
                  onClick={clearFilters}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Clear All
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Filters;