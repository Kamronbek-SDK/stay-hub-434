import React from 'react';
import { Star, MapPin, Wifi, Car, Coffee, Users, Heart } from 'lucide-react';

const HotelCard = ({ hotel }) => {
  const [isFavorite, setIsFavorite] = React.useState(false);

  const getAmenityIcon = (amenity) => {
    switch (amenity.toLowerCase()) {
      case 'wifi':
        return <Wifi className="h-4 w-4" />;
      case 'parking':
        return <Car className="h-4 w-4" />;
      case 'restaurant':
      case 'breakfast':
        return <Coffee className="h-4 w-4" />;
      case 'gym':
      case 'fitness':
        return <Users className="h-4 w-4" />;
      default:
        return <Coffee className="h-4 w-4" />;
    }
  };

  const toggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  const handleCardClick = () => {
    // TODO: Navigate to hotel details page
    console.log('Navigate to hotel details:', hotel.id);
  };

  return (
    <div 
      onClick={handleCardClick}
      className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden group"
    >
      {/* Hotel Image */}
      <div className="relative h-64 overflow-hidden">
        <div className="w-full h-full bg-gradient-to-br from-blue-400 via-purple-500 to-pink-400 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
          <span className="text-white font-semibold text-lg">{hotel.name}</span>
        </div>
        
        {/* Favorite Button */}
        <button
          onClick={toggleFavorite}
          className="absolute top-4 right-4 p-2 bg-white bg-opacity-90 rounded-full hover:bg-opacity-100 transition-all duration-200"
        >
          <Heart 
            className={`h-5 w-5 ${
              isFavorite ? 'text-red-500 fill-current' : 'text-gray-600'
            }`} 
          />
        </button>

        {/* Discount Badge */}
        {hotel.discount && (
          <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            -{hotel.discount}% OFF
          </div>
        )}

        {/* Rating Badge */}
        <div className="absolute bottom-4 right-4 bg-white bg-opacity-95 rounded-lg px-3 py-1 flex items-center space-x-1">
          <Star className="h-4 w-4 text-yellow-400 fill-current" />
          <span className="text-sm font-semibold text-gray-800">{hotel.rating}</span>
        </div>
      </div>

      {/* Hotel Details */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-800 mb-1 group-hover:text-blue-600 transition-colors">
              {hotel.name}
            </h3>
            <div className="flex items-center text-gray-600 mb-2">
              <MapPin className="h-4 w-4 mr-1" />
              <span className="text-sm">{hotel.location}</span>
            </div>
          </div>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {hotel.description || 'Experience luxury and comfort in this beautiful hotel with exceptional service and amenities.'}
        </p>

        {/* Amenities */}
        <div className="flex items-center flex-wrap gap-3 mb-4">
          {hotel.amenities && hotel.amenities.slice(0, 4).map((amenity, index) => (
            <div key={index} className="flex items-center space-x-1 text-gray-500 bg-gray-50 px-3 py-1 rounded-full">
              {getAmenityIcon(amenity)}
              <span className="text-xs font-medium">{amenity}</span>
            </div>
          ))}
          {hotel.amenities && hotel.amenities.length > 4 && (
            <span className="text-xs text-gray-500">+{hotel.amenities.length - 4} more</span>
          )}
        </div>

        {/* Reviews */}
        <div className="flex items-center mb-4">
          <div className="flex items-center space-x-1 mr-2">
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
          <span className="text-xs text-gray-600">
            {hotel.reviewCount || 0} reviews
          </span>
        </div>

        {/* Price and Availability */}
        <div className="border-t border-gray-100 pt-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-2xl font-bold text-blue-600">
                  ${hotel.price || 0}
                </span>
                {hotel.originalPrice && hotel.originalPrice > hotel.price && (
                  <span className="text-sm text-gray-500 line-through">
                    ${hotel.originalPrice}
                  </span>
                )}
              </div>
              <span className="text-xs text-gray-500">per night</span>
            </div>
            <div className="text-right">
              <div className={`text-xs font-medium mb-1 ${
                hotel.availability === 'available' ? 'text-green-600' : 
                hotel.availability === 'limited' ? 'text-orange-600' : 'text-red-600'
              }`}>
                {hotel.availability === 'available' ? 'Available' :
                 hotel.availability === 'limited' ? 'Limited rooms' : 'Fully booked'}
              </div>
              <button 
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 ${
                  hotel.availability === 'unavailable' 
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
                disabled={hotel.availability === 'unavailable'}
              >
                {hotel.availability === 'unavailable' ? 'Unavailable' : 'View Details'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelCard;