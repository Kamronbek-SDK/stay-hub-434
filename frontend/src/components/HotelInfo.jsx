import React from 'react';
import { Star, MapPin, Wifi, Car, Coffee, Users, Phone, Mail, Globe, Calendar, Clock, Shield, Award, Heart, Share2 } from 'lucide-react';

const HotelInfo = ({ hotel }) => {
  const [selectedImage, setSelectedImage] = React.useState(0);
  const [isFavorite, setIsFavorite] = React.useState(false);
  const [showAllAmenities, setShowAllAmenities] = React.useState(false);

  const mockImages = [
    { id: 1, url: '/api/placeholder/800/500', alt: 'Hotel Exterior' },
    { id: 2, url: '/api/placeholder/800/500', alt: 'Hotel Lobby' },
    { id: 3, url: '/api/placeholder/800/500', alt: 'Hotel Room' },
    { id: 4, url: '/api/placeholder/800/500', alt: 'Hotel Restaurant' },
    { id: 5, url: '/api/placeholder/800/500', alt: 'Hotel Pool' }
  ];

  const getAmenityIcon = (amenity) => {
    switch (amenity.toLowerCase()) {
      case 'wifi':
        return <Wifi className="h-5 w-5" />;
      case 'parking':
        return <Car className="h-5 w-5" />;
      case 'restaurant':
      case 'breakfast':
        return <Coffee className="h-5 w-5" />;
      case 'gym':
      case 'fitness':
        return <Users className="h-5 w-5" />;
      case 'spa':
        return <Award className="h-5 w-5" />;
      default:
        return <Shield className="h-5 w-5" />;
    }
  };

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: hotel.name,
        text: hotel.description,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  if (!hotel) {
    return (
      <div className="animate-pulse">
        <div className="h-96 bg-gray-200 rounded-2xl mb-6"></div>
        <div className="space-y-4">
          <div className="h-8 bg-gray-200 rounded w-3/4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          <div className="h-20 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Image Gallery */}
      <div className="relative">
        {/* Main Image */}
        <div className="relative h-96 rounded-2xl overflow-hidden">
          <div className="w-full h-full bg-gradient-to-br from-teal-400 via-blue-500 to-cyan-600 flex items-center justify-center">
            <span className="text-white text-2xl font-semibold">
              {mockImages[selectedImage].alt}
            </span>
          </div>
          
          {/* Action Buttons */}
          <div className="absolute top-4 right-4 flex space-x-2">
            <button
              onClick={toggleFavorite}
              className="p-3 bg-white bg-opacity-90 rounded-full hover:bg-opacity-100 transition-all duration-200"
            >
              <Heart 
                className={`h-5 w-5 ${
                  isFavorite ? 'text-red-500 fill-current' : 'text-gray-600'
                }`} 
              />
            </button>
            <button
              onClick={handleShare}
              className="p-3 bg-white bg-opacity-90 rounded-full hover:bg-opacity-100 transition-all duration-200"
            >
              <Share2 className="h-5 w-5 text-gray-600" />
            </button>
          </div>

          {/* Discount Badge */}
          {hotel.discount && (
            <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 rounded-full font-semibold">
              -{hotel.discount}% OFF
            </div>
          )}
        </div>

        {/* Thumbnail Images */}
        <div className="flex space-x-3 mt-4 overflow-x-auto">
          {mockImages.map((image, index) => (
            <button
              key={image.id}
              onClick={() => setSelectedImage(index)}
              className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden ${
                selectedImage === index ? 'ring-2 ring-blue-500' : ''
              }`}
            >
              <div className="w-full h-full bg-gradient-to-br from-teal-300 via-blue-400 to-cyan-500 flex items-center justify-center">
                <span className="text-white text-xs font-medium">{index + 1}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Hotel Header */}
      <div className="space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
          <div className="flex-1">
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
              {hotel.name}
            </h1>
            <div className="flex items-center text-gray-600 mb-3">
              <MapPin className="h-5 w-5 mr-2 text-teal-600" />
              <span className="text-lg">{hotel.location}</span>
            </div>
            
            {/* Rating and Reviews */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`h-5 w-5 ${
                      i < Math.floor(hotel.rating) 
                        ? 'text-yellow-400 fill-current' 
                        : 'text-gray-300'
                    }`} 
                  />
                ))}
                <span className="ml-2 text-lg font-semibold text-gray-800">
                  {hotel.rating}
                </span>
              </div>
              <span className="text-gray-600">
                ({hotel.reviewCount || 0} reviews)
              </span>
            </div>
          </div>

          {/* Price Section */}
          <div className="mt-6 lg:mt-0 lg:text-right">
            <div className="flex items-center justify-end space-x-2 mb-2">
              <span className="text-3xl font-bold text-teal-600">
                ${hotel.price}
              </span>
              {hotel.originalPrice && hotel.originalPrice > hotel.price && (
                <span className="text-xl text-gray-500 line-through">
                  ${hotel.originalPrice}
                </span>
              )}
            </div>
            <p className="text-gray-600 mb-4">per night</p>
            <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
              hotel.availability === 'available' ? 'bg-green-100 text-green-800' : 
              hotel.availability === 'limited' ? 'bg-orange-100 text-orange-800' : 'bg-red-100 text-red-800'
            }`}>
              {hotel.availability === 'available' ? 'Available' :
               hotel.availability === 'limited' ? 'Limited rooms' : 'Fully booked'}
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Hotel</h2>
        <p className="text-gray-700 leading-relaxed">
          {hotel.description || 'Experience luxury and comfort at this exceptional hotel. Located in the heart of Uzbekistan, we offer world-class amenities, outstanding service, and unforgettable experiences. Our dedicated staff ensures every guest enjoys a memorable stay with attention to every detail.'}
        </p>
      </div>

      {/* Amenities */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Amenities & Services</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {(hotel.amenities || []).slice(0, showAllAmenities ? undefined : 8).map((amenity, index) => (
            <div key={index} className="flex items-center space-x-3 bg-white border border-gray-200 rounded-lg p-4 hover:border-teal-300 transition-colors">
              <div className="p-2 bg-teal-100 text-teal-600 rounded-lg">
                {getAmenityIcon(amenity)}
              </div>
              <span className="font-medium text-gray-800">{amenity}</span>
            </div>
          ))}
        </div>
        
        {hotel.amenities && hotel.amenities.length > 8 && (
          <button
            onClick={() => setShowAllAmenities(!showAllAmenities)}
            className="mt-4 text-teal-600 hover:text-teal-700 font-medium"
          >
            {showAllAmenities ? 'Show Less' : `Show ${hotel.amenities.length - 8} More Amenities`}
          </button>
        )}
      </div>

      {/* Contact Information */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Phone</p>
                <p className="font-semibold text-gray-900">
                  {hotel.phone || '+998 71 123 4567'}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="font-semibold text-gray-900">
                  {hotel.email || 'info@hotel.com'}
                </p>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
                <Globe className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Website</p>
                <p className="font-semibold text-blue-600 hover:text-blue-700 cursor-pointer">
                  {hotel.website || 'www.hotel.com'}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-orange-100 text-orange-600 rounded-lg">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Check-in / Check-out</p>
                <p className="font-semibold text-gray-900">
                  {hotel.checkInTime || '3:00 PM'} / {hotel.checkOutTime || '11:00 AM'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hotel Policies */}
      <div className="bg-gray-50 rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Hotel Policies</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Check-in/Check-out</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Check-in: {hotel.checkInTime || '3:00 PM'}</li>
              <li>• Check-out: {hotel.checkOutTime || '11:00 AM'}</li>
              <li>• Early check-in subject to availability</li>
              <li>• Late check-out available for additional fee</li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Policies</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Non-smoking property</li>
              <li>• Pets not allowed</li>
              <li>• Valid ID required at check-in</li>
              <li>• Credit card required for incidentals</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelInfo;