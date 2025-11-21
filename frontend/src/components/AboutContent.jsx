import React from 'react';
import { MapPin, Users, Star, Award, Globe, Heart, Shield, Clock } from 'lucide-react';

const AboutContent = () => {
  const [stats, setStats] = React.useState({
    hotels: 0,
    customers: 0,
    reviews: 0,
    years: 0
  });
  const [isVisible, setIsVisible] = React.useState(false);

  const finalStats = {
    hotels: 150,
    customers: 12500,
    reviews: 25000,
    years: 5
  };

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    const statsElement = document.getElementById('stats-section');
    if (statsElement) {
      observer.observe(statsElement);
    }

    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    if (isVisible) {
      const duration = 2000;
      const intervals = {
        hotels: setInterval(() => {
          setStats(prev => ({
            ...prev,
            hotels: prev.hotels < finalStats.hotels ? prev.hotels + 1 : finalStats.hotels
          }));
        }, duration / finalStats.hotels),
        customers: setInterval(() => {
          setStats(prev => ({
            ...prev,
            customers: prev.customers < finalStats.customers ? prev.customers + 100 : finalStats.customers
          }));
        }, duration / (finalStats.customers / 100)),
        reviews: setInterval(() => {
          setStats(prev => ({
            ...prev,
            reviews: prev.reviews < finalStats.reviews ? prev.reviews + 200 : finalStats.reviews
          }));
        }, duration / (finalStats.reviews / 200)),
        years: setInterval(() => {
          setStats(prev => ({
            ...prev,
            years: prev.years < finalStats.years ? prev.years + 1 : finalStats.years
          }));
        }, duration / finalStats.years)
      };

      setTimeout(() => {
        Object.values(intervals).forEach(clearInterval);
        setStats(finalStats);
      }, duration + 100);

      return () => {
        Object.values(intervals).forEach(clearInterval);
      };
    }
  }, [isVisible]);

  const features = [
    {
      icon: MapPin,
      title: 'Local Expertise',
      description: 'Deep knowledge of Uzbekistan\'s hospitality landscape and hidden gems across the Silk Road.',
      color: 'bg-teal-100 text-teal-600'
    },
    {
      icon: Shield,
      title: 'Trusted Partners',
      description: 'All our hotel partners are verified and meet our strict quality and safety standards.',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: Heart,
      title: 'Personalized Service',
      description: 'Tailored recommendations and 24/7 support to ensure your perfect Uzbekistan experience.',
      color: 'bg-purple-100 text-purple-600'
    },
    {
      icon: Globe,
      title: 'Cultural Bridge',
      description: 'Connecting international travelers with authentic Uzbek hospitality and cultural experiences.',
      color: 'bg-green-100 text-green-600'
    }
  ];

  const achievements = [
    {
      icon: Award,
      title: 'Best Travel Platform 2023',
      description: 'Recognized by Uzbekistan Tourism Board',
      year: '2023'
    },
    {
      icon: Star,
      title: 'Excellence in Hospitality',
      description: 'Awarded by Central Asia Travel Association',
      year: '2022'
    },
    {
      icon: Users,
      title: 'Customer Choice Award',
      description: 'Voted by 10,000+ satisfied travelers',
      year: '2022'
    }
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Discover the
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-blue-600">
              Magic of Uzbekistan
            </span>
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            We're passionate about connecting travelers with the rich heritage and warm hospitality 
            of Uzbekistan. From the ancient cities of Samarkand and Bukhara to the modern capital 
            of Tashkent, we help you find the perfect accommodation for your journey along the Silk Road.
          </p>
          <div className="flex items-center justify-center space-x-4">
            <div className="w-16 h-1 bg-gradient-to-r from-teal-600 to-blue-600 rounded"></div>
            <MapPin className="h-8 w-8 text-teal-600" />
            <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats-section" className="bg-gradient-to-r from-teal-50 via-blue-50 to-purple-50 rounded-3xl p-8 md:p-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Impact in Numbers
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Since our founding, we've helped thousands of travelers discover the beauty of Uzbekistan
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-teal-600 mb-2">
              {stats.hotels}+
            </div>
            <p className="text-gray-700 font-medium">Partner Hotels</p>
            <p className="text-sm text-gray-500">Across all major cities</p>
          </div>
          
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
              {stats.customers.toLocaleString()}+
            </div>
            <p className="text-gray-700 font-medium">Happy Travelers</p>
            <p className="text-sm text-gray-500">From around the world</p>
          </div>
          
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-purple-600 mb-2">
              {stats.reviews.toLocaleString()}+
            </div>
            <p className="text-gray-700 font-medium">Verified Reviews</p>
            <p className="text-sm text-gray-500">Average 4.8/5 rating</p>
          </div>
          
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-green-600 mb-2">
              {stats.years}+
            </div>
            <p className="text-gray-700 font-medium">Years of Experience</p>
            <p className="text-sm text-gray-500">In Uzbek hospitality</p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Our Story
          </h2>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              Founded in 2019 by a group of travel enthusiasts and Uzbekistan natives, UzHotels 
              was born from a simple yet powerful vision: to showcase the incredible hospitality 
              and cultural richness of Uzbekistan to the world.
            </p>
            <p>
              Having witnessed the transformation of Uzbekistan's tourism industry and the opening 
              of this magnificent country to international visitors, we recognized the need for a 
              platform that could bridge the gap between global travelers and local hospitality providers.
            </p>
            <p>
              Today, we're proud to work with over 150 carefully selected hotels, guesthouses, and 
              boutique accommodations across Uzbekistan, each chosen for their commitment to quality, 
              authenticity, and exceptional guest experiences.
            </p>
          </div>
        </div>
        
        <div className="relative">
          <div className="aspect-w-4 aspect-h-3 rounded-2xl overflow-hidden">
            <div className="w-full h-80 bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
              <div className="text-center text-white">
                <MapPin className="h-16 w-16 mx-auto mb-4" />
                <p className="text-xl font-semibold">Uzbekistan's Beauty</p>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-white rounded-full shadow-lg flex items-center justify-center">
            <Heart className="h-8 w-8 text-red-500" />
          </div>
          <div className="absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-r from-teal-600 to-blue-600 rounded-full flex items-center justify-center">
            <Star className="h-6 w-6 text-white" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Makes Us Special
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We're more than just a booking platform – we're your gateway to authentic Uzbek experiences
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 group">
                <div className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Achievements Section */}
      <section className="bg-gray-50 rounded-3xl p-8 md:p-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Recognition & Awards
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our commitment to excellence has been recognized by industry leaders and travelers alike
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-teal-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{achievement.title}</h3>
                <p className="text-gray-600 mb-2">{achievement.description}</p>
                <span className="inline-block bg-teal-100 text-teal-800 px-3 py-1 rounded-full text-sm font-medium">
                  {achievement.year}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Values Section */}
      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Core Values
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            These principles guide everything we do and shape every interaction with our partners and guests
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-teal-100 to-teal-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl">🤝</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Authenticity</h3>
            <p className="text-gray-600 leading-relaxed">
              We believe in showcasing the genuine culture and traditions of Uzbekistan, 
              connecting travelers with authentic local experiences.
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl">⭐</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Excellence</h3>
            <p className="text-gray-600 leading-relaxed">
              We maintain the highest standards in everything we do, from partner selection 
              to customer service, ensuring exceptional experiences for all.
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-purple-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl">🌍</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Sustainability</h3>
            <p className="text-gray-600 leading-relaxed">
              We're committed to responsible tourism that benefits local communities 
              and preserves Uzbekistan's cultural and natural heritage for future generations.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center bg-gradient-to-r from-teal-600 to-blue-600 rounded-3xl p-8 md:p-12 text-white">
        <Clock className="h-16 w-16 mx-auto mb-6 opacity-90" />
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Ready to Explore Uzbekistan?
        </h2>
        <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
          Join thousands of travelers who have discovered the magic of Uzbekistan with our carefully 
          curated selection of accommodations.
        </p>
        <button className="bg-white text-teal-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
          Start Your Journey
        </button>
      </section>
    </div>
  );
};

export default AboutContent;