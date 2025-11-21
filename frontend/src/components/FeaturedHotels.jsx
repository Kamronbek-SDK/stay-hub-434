import React from 'react';
import { Star, MapPin, Wifi, Car, Coffee } from 'lucide-react';

const FeaturedHotels = () => {
  // Mock data for featured hotels
  const featuredHotels = [
    {
      id: 1,
      name: 'Hyatt Regency Tashkent',
      location: 'Tashkent City Center',
      price: 180,
      originalPrice: 220,
      rating: 4.8,
      reviewCount: 1247,
      image: '/api/placeholder/400/250',
      amenities: ['WiFi', 'Parking', 'Restaurant'],
      description: 'Luxury hotel in the heart of Tashkent with modern amenities and exceptional service.',
      discount: 18
    },
    {
      id: 2,
      name: 'Bakhtiyor Hotel Samarkand',
      location: 'Near Registan Square',
      price: 95,
      originalPrice: 120,
      rating: 4.6,
      reviewCount: 892,
      image: '/api/placeholder/400/250',
      amenities: ['WiFi', 'Restaurant', 'Pool'],
      description: 'Traditional Uzbek hospitality with stunning views of historical monuments.',
      discount: 21
    },
    {
      id: 3,
      name: 'Khiva Palace Hotel',
      location: 'Ichan Kala, Khiva',
      price: 110,
      originalPrice: 135,
      rating: 4.7,
      reviewCount: 634,
      image: '/api/placeholder/400/250',
      amenities: ['WiFi', 'Parking', 'Spa'],
      description: 'Historic charm meets modern comfort in the ancient city of Khiva.',
      discount: 15
    },
    {
      id: 4,
      name: 'Bukhara Grand Hotel',
      location: 'Historic Bukhara',
      price: 85,
      originalPrice: 105,
      rating: 4.5,
      reviewCount: 756,
      image: '/api/placeholder/400/250',
      amenities: ['WiFi', 'Restaurant', 'Garden'],
      description: 'Experience the magic of Bukhara with authentic local architecture.',
      discount: 19
    }
  ];

  const getAmenityIcon = (amenity) => {
    switch (amenity) {
      case 'WiFi':
        return <Wifi className="h-4 w-4" />;
      case 'Parking':
        return <Car className="h-4 w-4" />;
      case 'Restaurant':
      case 'Pool':
      case 'Spa':
      case 'Garden':
        return <Coffee className="h-4 w-4" />;
      default:
        return null;
    }
  };

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Featured Hotels in Uzbekistan
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover handpicked luxury and boutique hotels offering the best of Uzbek hospitality
          </p>
        </div>

        {/* Hotels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {featuredHotels.map((hotel) => (
            <div key={hotel.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              {/* Hotel Image */}
              <div className="relative">
                <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                  <span className="text-white font-semibold">Hotel Image</span>
                </div>
                {hotel.discount && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    -{hotel.discount}%
                  </div>
                )}
                <div className="absolute top-4 right-4 bg-white bg-opacity-90 rounded-lg px-2 py-1 flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-semibold text-gray-800">{hotel.rating}</span>
                </div>
              </div>

              {/* Hotel Details */}
              <div className="p-5">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{hotel.name}</h3>
                
                <div className="flex items-center text-gray-600 mb-3">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span className="text-sm">{hotel.location}</span>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{hotel.description}</p>

                {/* Amenities */}
                <div className="flex items-center space-x-3 mb-4">
                  {hotel.amenities.slice(0, 3).map((amenity, index) => (
                    <div key={index} className="flex items-center space-x-1 text-gray-500">
                      {getAmenityIcon(amenity)}
                      <span className="text-xs">{amenity}</span>
                    </div>
                  ))}
                </div>

                {/* Reviews */}
                <div className="flex items-center text-gray-600 mb-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`h-3 w-3 ${
                          i < Math.floor(hotel.rating) 
                            ? 'text-yellow-400 fill-current' 
                            : 'text-gray-300'
                        }`} 
                      />
                    ))}
                  </div>
                  <span className="text-xs ml-2">({hotel.reviewCount} reviews)</span>
                </div>

                {/* Price and Book Button */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-blue-600">${hotel.price}</span>
                      {hotel.originalPrice && (
                        <span className="text-sm text-gray-500 line-through">${hotel.originalPrice}</span>
                      )}
                    </div>
                    <span className="text-xs text-gray-500">per night</span>
                  </div>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm font-semibold">
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-semibold">
            View All Hotels
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedHotels;