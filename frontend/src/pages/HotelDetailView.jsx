import React from 'react';
import { useParams } from 'react-router-dom';
import HotelInfo from '../components/HotelInfo';
import MapView from '../components/MapView';
import ContactForm from '../components/ContactForm';
import { ArrowLeft, Calendar, Users, Shield } from 'lucide-react';

const HotelDetailView = () => {
  const { id } = useParams();
  const [hotel, setHotel] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [activeTab, setActiveTab] = React.useState('overview');
  const [bookingData, setBookingData] = React.useState({
    checkIn: '',
    checkOut: '',
    guests: 1
  });

  // Mock hotel data
  const mockHotel = {
    id: parseInt(id) || 1,
    name: 'Hyatt Regency Tashkent',
    location: 'Tashkent City Center',
    address: '1 Amir Temur Square, Tashkent 100000, Uzbekistan',
    price: 180,
    originalPrice: 220,
    rating: 4.8,
    reviewCount: 1247,
    amenities: [
      'WiFi', 'Parking', 'Restaurant', 'Gym', 'Spa', 'Pool', 
      'Business Center', 'Room Service', 'Laundry', 'Airport Shuttle',
      'Concierge', 'Bar', 'Conference Rooms', 'Pet Friendly'
    ],
    availability: 'available',
    discount: 18,
    description: 'Experience luxury and sophistication at Hyatt Regency Tashkent, located in the heart of Uzbekistan\'s vibrant capital. Our hotel combines modern elegance with traditional Uzbek hospitality, offering world-class amenities and exceptional service. Whether you\'re visiting for business or leisure, enjoy spacious rooms with stunning city views, multiple dining options featuring local and international cuisine, and easy access to major attractions including the historic Old City and bustling Chorsu Bazaar.',
    phone: '+998 71 123 4567',
    email: 'info@hyattregency-tashkent.com',
    website: 'www.hyatt.com/tashkent',
    checkInTime: '3:00 PM',
    checkOutTime: '11:00 AM'
  };

  React.useEffect(() => {
    const fetchHotel = async () => {
      setLoading(true);
      try {
        // TODO: Connect to the backend API when ready
        // const response = await fetch(`http://localhost:8000/api/hotels/${id}`);
        // const data = await response.json();
        // setHotel(data);

        // Using mock data for now
        setTimeout(() => {
          setHotel(mockHotel);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Failed to fetch hotel:', error);
        setLoading(false);
      }
    };

    fetchHotel();
  }, [id]);

  const handleBookingDataChange = (key, value) => {
    setBookingData(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleBookNow = () => {
    // TODO: Implement booking flow
    console.log('Book now clicked', { hotel: hotel.id, ...bookingData });
  };

  const goBack = () => {
    window.history.back();
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: null },
    { id: 'location', label: 'Location', icon: null },
    { id: 'contact', label: 'Contact', icon: null }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-teal-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading hotel details...</p>
        </div>
      </div>
    );
  }

  if (!hotel) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Hotel not found</h2>
          <p className="text-gray-600 mb-4">The hotel you're looking for doesn't exist.</p>
          <button
            onClick={goBack}
            className="bg-teal-600 text-white px-6 py-2 rounded-lg hover:bg-teal-700 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Back Button */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={goBack}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Hotels</span>
            </button>
            
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-2 text-sm text-gray-600">
                <Shield className="h-4 w-4 text-green-600" />
                <span>Verified Hotel</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="lg:grid lg:grid-cols-3 lg:gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Tab Navigation */}
            <div className="bg-white border border-gray-200 rounded-2xl p-2">
              <nav className="flex space-x-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeTab === tab.id
                        ? 'bg-gradient-to-r from-teal-600 to-blue-600 text-white'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Tab Content */}
            <div className="min-h-[600px]">
              {activeTab === 'overview' && <HotelInfo hotel={hotel} />}
              {activeTab === 'location' && <MapView hotel={hotel} />}
              {activeTab === 'contact' && <ContactForm hotel={hotel} />}
            </div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1 mt-8 lg:mt-0">
            <div className="sticky top-24">
              {/* Booking Card */}
              <div className="bg-white border border-gray-200 rounded-2xl shadow-lg p-6 mb-6">
                <div className="text-center mb-6">
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <span className="text-3xl font-bold text-teal-600">
                      ${hotel.price}
                    </span>
                    {hotel.originalPrice && hotel.originalPrice > hotel.price && (
                      <span className="text-xl text-gray-500 line-through">
                        ${hotel.originalPrice}
                      </span>
                    )}
                  </div>
                  <p className="text-gray-600">per night</p>
                  {hotel.discount && (
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-red-100 text-red-800 text-sm font-medium mt-2">
                      Save {hotel.discount}%
                    </div>
                  )}
                </div>

                {/* Booking Form */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Calendar className="h-4 w-4 inline mr-1" />
                      Check-in
                    </label>
                    <input
                      type="date"
                      value={bookingData.checkIn}
                      onChange={(e) => handleBookingDataChange('checkIn', e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Calendar className="h-4 w-4 inline mr-1" />
                      Check-out
                    </label>
                    <input
                      type="date"
                      value={bookingData.checkOut}
                      onChange={(e) => handleBookingDataChange('checkOut', e.target.value)}
                      min={bookingData.checkIn || new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Users className="h-4 w-4 inline mr-1" />
                      Guests
                    </label>
                    <select
                      value={bookingData.guests}
                      onChange={(e) => handleBookingDataChange('guests', parseInt(e.target.value))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    >
                      {[1,2,3,4,5,6,7,8].map(num => (
                        <option key={num} value={num}>
                          {num} Guest{num > 1 ? 's' : ''}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Total Calculation */}
                  {bookingData.checkIn && bookingData.checkOut && (
                    <div className="bg-teal-50 rounded-lg p-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-700">Subtotal:</span>
                        <span className="font-semibold">
                          ${hotel.price * Math.max(1, Math.ceil((new Date(bookingData.checkOut) - new Date(bookingData.checkIn)) / (1000 * 60 * 60 * 24)))}
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-sm text-gray-600">
                        <span>Taxes & fees:</span>
                        <span>$25</span>
                      </div>
                      <hr className="my-2" />
                      <div className="flex justify-between items-center font-bold text-lg">
                        <span>Total:</span>
                        <span className="text-teal-600">
                          ${hotel.price * Math.max(1, Math.ceil((new Date(bookingData.checkOut) - new Date(bookingData.checkIn)) / (1000 * 60 * 60 * 24))) + 25}
                        </span>
                      </div>
                    </div>
                  )}

                  <button
                    onClick={handleBookNow}
                    disabled={hotel.availability === 'unavailable'}
                    className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                      hotel.availability === 'unavailable'
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-gradient-to-r from-teal-600 to-blue-600 text-white hover:from-teal-700 hover:to-blue-700'
                    }`}
                  >
                    {hotel.availability === 'unavailable' ? 'Unavailable' : 'Book Now'}
                  </button>

                  <p className="text-xs text-gray-500 text-center">
                    Free cancellation until 24 hours before check-in
                  </p>
                </div>
              </div>

              {/* Hotel Highlights */}
              <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-2xl p-6">
                <h3 className="font-bold text-gray-900 mb-4">Why Book With Us?</h3>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-2 text-sm text-gray-700">
                    <div className="w-2 h-2 bg-teal-600 rounded-full"></div>
                    <span>Best price guarantee</span>
                  </li>
                  <li className="flex items-center space-x-2 text-sm text-gray-700">
                    <div className="w-2 h-2 bg-teal-600 rounded-full"></div>
                    <span>Free cancellation</span>
                  </li>
                  <li className="flex items-center space-x-2 text-sm text-gray-700">
                    <div className="w-2 h-2 bg-teal-600 rounded-full"></div>
                    <span>Instant confirmation</span>
                  </li>
                  <li className="flex items-center space-x-2 text-sm text-gray-700">
                    <div className="w-2 h-2 bg-teal-600 rounded-full"></div>
                    <span>24/7 customer support</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelDetailView;