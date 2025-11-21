import React from 'react';
import { MapPin, Phone, Mail, Clock, Globe, Navigation, Car, Train, Plane, Bus } from 'lucide-react';

const AddressInfo = () => {
  const [selectedOffice, setSelectedOffice] = React.useState(0);
  const [directions, setDirections] = React.useState('');

  const offices = [
    {
      id: 1,
      name: 'Headquarters',
      type: 'Main Office',
      address: {
        street: '1 Amir Temur Square',
        city: 'Tashkent',
        postalCode: '100000',
        country: 'Uzbekistan'
      },
      coordinates: { lat: 41.311151, lng: 69.279737 },
      phone: '+998 71 123 4567',
      fax: '+998 71 123 4568',
      email: 'info@uzhotels.com',
      hours: {
        weekdays: '9:00 AM - 6:00 PM',
        saturday: '10:00 AM - 4:00 PM',
        sunday: 'Closed'
      },
      timezone: 'GMT+5 (Uzbekistan Time)',
      description: 'Our main office in the heart of Tashkent, easily accessible from all parts of the city.',
      amenities: ['Parking Available', 'Public Transport Access', 'Meeting Rooms', 'WiFi']
    },
    {
      id: 2,
      name: 'Regional Office',
      type: 'Branch Office',
      address: {
        street: '45 Registan Street',
        city: 'Samarkand',
        postalCode: '140100',
        country: 'Uzbekistan'
      },
      coordinates: { lat: 39.627012, lng: 66.971249 },
      phone: '+998 66 234 5678',
      email: 'samarkand@uzhotels.com',
      hours: {
        weekdays: '9:00 AM - 5:00 PM',
        saturday: '10:00 AM - 3:00 PM',
        sunday: 'Closed'
      },
      timezone: 'GMT+5 (Uzbekistan Time)',
      description: 'Our regional office serving the historic Samarkand region and surrounding areas.',
      amenities: ['Tourist Information', 'Local Guides', 'Cultural Programs']
    },
    {
      id: 3,
      name: 'Customer Service Hub',
      type: 'Support Center',
      address: {
        street: '78 Islam Karimov Street',
        city: 'Bukhara',
        postalCode: '200100',
        country: 'Uzbekistan'
      },
      coordinates: { lat: 39.767, lng: 64.422 },
      phone: '+998 65 345 6789',
      email: 'bukhara@uzhotels.com',
      hours: {
        weekdays: '8:00 AM - 8:00 PM',
        saturday: '9:00 AM - 6:00 PM',
        sunday: '10:00 AM - 4:00 PM'
      },
      timezone: 'GMT+5 (Uzbekistan Time)',
      description: '24/7 customer support hub providing assistance to travelers across Uzbekistan.',
      amenities: ['24/7 Support', 'Emergency Assistance', 'Multilingual Staff']
    }
  ];

  const transportationOptions = [
    {
      icon: Car,
      method: 'By Car',
      description: 'Free parking available on-site. Use GPS coordinates for precise navigation.',
      time: '15-30 minutes from city center',
      color: 'text-blue-600'
    },
    {
      icon: Bus,
      method: 'Public Bus',
      description: 'Bus routes 3, 7, and 15 stop within 200m of our office.',
      time: '5-minute walk from bus stop',
      color: 'text-green-600'
    },
    {
      icon: Train,
      method: 'Metro/Tram',
      description: 'Amir Temur Square metro station is 300m away.',
      time: '3-minute walk from station',
      color: 'text-purple-600'
    },
    {
      icon: Plane,
      method: 'From Airport',
      description: 'Tashkent International Airport is 12km away.',
      time: '25-30 minutes by taxi',
      color: 'text-orange-600'
    }
  ];

  const emergencyContacts = [
    {
      type: 'Emergency Hotline',
      number: '+998 71 911 0000',
      description: '24/7 emergency assistance for travelers',
      icon: Phone
    },
    {
      type: 'WhatsApp Support',
      number: '+998 90 123 4567',
      description: 'Quick support via WhatsApp',
      icon: MessageSquare
    }
  ];

  const currentOffice = offices[selectedOffice];

  const getDirections = () => {
    const address = `${currentOffice.address.street}, ${currentOffice.address.city}, ${currentOffice.address.country}`;
    const encodedAddress = encodeURIComponent(address);
    window.open(`https://www.google.com/maps/search/${encodedAddress}`, '_blank');
  };

  const callOffice = (phone) => {
    window.open(`tel:${phone.replace(/\s/g, '')}`, '_self');
  };

  const emailOffice = (email) => {
    window.open(`mailto:${email}`, '_self');
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center mb-4">
          <MapPin className="h-8 w-8 text-teal-600" />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          Visit Our Offices
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          We have multiple locations across Uzbekistan to serve you better. 
          Find the office nearest to you or contact us anytime.
        </p>
      </div>

      {/* Office Selector */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-teal-50 to-blue-50 p-6 border-b border-gray-200">
          <div className="flex flex-wrap gap-2">
            {offices.map((office, index) => (
              <button
                key={office.id}
                onClick={() => setSelectedOffice(index)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  selectedOffice === index
                    ? 'bg-teal-600 text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                {office.name}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Office Details */}
        <div className="p-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Office Information */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{currentOffice.name}</h3>
                    <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                      {currentOffice.type}
                    </span>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{currentOffice.description}</p>
              </div>

              {/* Address */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                  <MapPin className="h-4 w-4 mr-2 text-gray-600" />
                  Address
                </h4>
                <div className="text-gray-700">
                  <p>{currentOffice.address.street}</p>
                  <p>{currentOffice.address.city}, {currentOffice.address.postalCode}</p>
                  <p>{currentOffice.address.country}</p>
                </div>
                <button
                  onClick={getDirections}
                  className="mt-3 flex items-center space-x-2 text-teal-600 hover:text-teal-700 font-medium text-sm"
                >
                  <Navigation className="h-4 w-4" />
                  <span>Get Directions</span>
                </button>
              </div>

              {/* Contact Details */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                    <Phone className="h-4 w-4 mr-2 text-blue-600" />
                    Phone
                  </h4>
                  <button
                    onClick={() => callOffice(currentOffice.phone)}
                    className="text-blue-600 hover:text-blue-700 font-medium"
                  >
                    {currentOffice.phone}
                  </button>
                  {currentOffice.fax && (
                    <p className="text-sm text-gray-600 mt-1">
                      Fax: {currentOffice.fax}
                    </p>
                  )}
                </div>
                
                <div className="bg-green-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                    <Mail className="h-4 w-4 mr-2 text-green-600" />
                    Email
                  </h4>
                  <button
                    onClick={() => emailOffice(currentOffice.email)}
                    className="text-green-600 hover:text-green-700 font-medium break-all"
                  >
                    {currentOffice.email}
                  </button>
                </div>
              </div>

              {/* Office Amenities */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Office Amenities</h4>
                <div className="flex flex-wrap gap-2">
                  {currentOffice.amenities.map((amenity, index) => (
                    <span
                      key={index}
                      className="bg-teal-100 text-teal-800 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Hours & Transportation */}
            <div className="space-y-6">
              {/* Office Hours */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
                  <Clock className="h-5 w-5 mr-2 text-gray-600" />
                  Office Hours
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Monday - Friday:</span>
                    <span className="font-medium text-gray-900">{currentOffice.hours.weekdays}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Saturday:</span>
                    <span className="font-medium text-gray-900">{currentOffice.hours.saturday}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sunday:</span>
                    <span className="font-medium text-gray-900">{currentOffice.hours.sunday}</span>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Globe className="h-4 w-4" />
                    <span>Timezone: {currentOffice.timezone}</span>
                  </div>
                </div>
              </div>

              {/* Transportation */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h4 className="font-semibold text-gray-900 mb-4">How to Reach Us</h4>
                <div className="space-y-4">
                  {transportationOptions.map((option, index) => {
                    const Icon = option.icon;
                    return (
                      <div key={index} className="flex items-start space-x-3">
                        <div className={`w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center ${option.color}`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <h5 className="font-medium text-gray-900">{option.method}</h5>
                          <p className="text-sm text-gray-600">{option.description}</p>
                          <p className="text-xs text-gray-500 mt-1">{option.time}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Contacts */}
      <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Phone className="h-6 w-6 text-red-600" />
          <h3 className="text-xl font-bold text-red-900">Emergency Contacts</h3>
        </div>
        <p className="text-red-700 mb-4">
          For urgent matters outside business hours, use these emergency contact numbers:
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          {emergencyContacts.map((contact, index) => {
            const Icon = contact.icon;
            return (
              <div key={index} className="bg-white rounded-lg p-4 border border-red-200">
                <div className="flex items-center space-x-3">
                  <Icon className="h-5 w-5 text-red-600" />
                  <div>
                    <h4 className="font-semibold text-red-900">{contact.type}</h4>
                    <button
                      onClick={() => callOffice(contact.number)}
                      className="text-red-600 hover:text-red-700 font-medium"
                    >
                      {contact.number}
                    </button>
                    <p className="text-sm text-gray-600 mt-1">{contact.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
        <div className="h-80 bg-gradient-to-br from-teal-100 via-blue-100 to-cyan-100 flex items-center justify-center relative">
          <div className="text-center">
            <MapPin className="h-16 w-16 text-teal-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{currentOffice.name}</h3>
            <p className="text-gray-600">{currentOffice.address.city}, {currentOffice.address.country}</p>
            <button
              onClick={getDirections}
              className="mt-4 bg-teal-600 text-white px-6 py-2 rounded-lg hover:bg-teal-700 transition-colors"
            >
              View on Google Maps
            </button>
          </div>
          <div className="absolute top-4 right-4 bg-white rounded-lg px-3 py-2 shadow-md">
            <span className="text-sm font-medium text-gray-700">Interactive Map</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddressInfo;