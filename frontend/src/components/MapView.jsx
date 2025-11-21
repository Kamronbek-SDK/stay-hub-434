import React from 'react';
import { MapPin, Navigation, Phone, Globe, Car, Clock } from 'lucide-react';

const MapView = ({ hotel }) => {
  const [mapLoaded, setMapLoaded] = React.useState(false);

  React.useEffect(() => {
    // Simulate map loading
    const timer = setTimeout(() => {
      setMapLoaded(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const nearbyPlaces = [
    {
      id: 1,
      name: 'Registan Square',
      type: 'Historical Site',
      distance: '0.5 km',
      walkTime: '5 min walk',
      icon: '🏛️'
    },
    {
      id: 2,
      name: 'City Center Mall',
      type: 'Shopping',
      distance: '1.2 km',
      walkTime: '12 min walk',
      icon: '🛍️'
    },
    {
      id: 3,
      name: 'Central Park',
      type: 'Recreation',
      distance: '0.8 km',
      walkTime: '8 min walk',
      icon: '🌳'
    },
    {
      id: 4,
      name: 'International Airport',
      type: 'Transportation',
      distance: '25 km',
      walkTime: '30 min drive',
      icon: '✈️'
    },
    {
      id: 5,
      name: 'Train Station',
      type: 'Transportation',
      distance: '3.5 km',
      walkTime: '15 min drive',
      icon: '🚂'
    },
    {
      id: 6,
      name: 'Traditional Bazaar',
      type: 'Shopping',
      distance: '1.8 km',
      walkTime: '18 min walk',
      icon: '🏪'
    }
  ];

  const getDirections = () => {
    const address = encodeURIComponent(`${hotel.name}, ${hotel.location}`);
    window.open(`https://www.google.com/maps/search/${address}`, '_blank');
  };

  if (!hotel) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-8 bg-gray-200 rounded w-1/3"></div>
        <div className="h-64 bg-gray-200 rounded-2xl"></div>
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Map Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Location & Map</h2>
        <button
          onClick={getDirections}
          className="flex items-center space-x-2 bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors"
        >
          <Navigation className="h-4 w-4" />
          <span>Get Directions</span>
        </button>
      </div>

      {/* Address */}
      <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-2xl p-6">
        <div className="flex items-start space-x-3">
          <MapPin className="h-6 w-6 text-teal-600 mt-1" />
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Address</h3>
            <p className="text-gray-700 leading-relaxed">
              {hotel.address || `${hotel.name}, ${hotel.location}, Uzbekistan`}
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Map */}
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
        <div className="relative h-80">
          {!mapLoaded ? (
            <div className="absolute inset-0 bg-gradient-to-br from-teal-100 via-blue-100 to-cyan-100 flex items-center justify-center">
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600 mx-auto mb-2"></div>
                <p className="text-gray-600">Loading map...</p>
              </div>
            </div>
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-teal-200 via-blue-200 to-cyan-200 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-12 w-12 text-teal-600 mx-auto mb-2" />
                <p className="text-lg font-semibold text-gray-800">{hotel.name}</p>
                <p className="text-gray-600">{hotel.location}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Transportation Info */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
          <Car className="h-8 w-8 text-blue-600 mx-auto mb-2" />
          <h4 className="font-semibold text-gray-900 mb-1">Parking</h4>
          <p className="text-sm text-gray-600">Free on-site parking available</p>
        </div>
        
        <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
          <Navigation className="h-8 w-8 text-green-600 mx-auto mb-2" />
          <h4 className="font-semibold text-gray-900 mb-1">Public Transport</h4>
          <p className="text-sm text-gray-600">Bus stop 2 minutes walk</p>
        </div>
        
        <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
          <Clock className="h-8 w-8 text-orange-600 mx-auto mb-2" />
          <h4 className="font-semibold text-gray-900 mb-1">Airport</h4>
          <p className="text-sm text-gray-600">25 km / 30 min drive</p>
        </div>
      </div>

      {/* Nearby Places */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">What's Nearby</h3>
        <div className="space-y-3">
          {nearbyPlaces.map((place) => (
            <div key={place.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:border-teal-300 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{place.icon}</span>
                  <div>
                    <h4 className="font-semibold text-gray-900">{place.name}</h4>
                    <p className="text-sm text-gray-600">{place.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">{place.distance}</p>
                  <p className="text-sm text-gray-600">{place.walkTime}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Local Area Information */}
      <div className="bg-gray-50 rounded-2xl p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">About the Area</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Located in the heart of {hotel.location || 'the city'}, this hotel provides easy access to major attractions, 
          business districts, and cultural landmarks. The area is known for its rich history, vibrant culture, 
          and excellent dining options.
        </p>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Popular Attractions</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Historic city center</li>
              <li>• Traditional markets and bazaars</li>
              <li>• Museums and art galleries</li>
              <li>• Beautiful parks and gardens</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Dining & Entertainment</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Traditional Uzbek restaurants</li>
              <li>• International cuisine options</li>
              <li>• Cafes and tea houses</li>
              <li>• Cultural performances</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapView;