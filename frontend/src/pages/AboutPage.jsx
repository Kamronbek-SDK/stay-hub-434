import React from 'react';
import AboutContent from '../components/AboutContent';
import MissionStatement from '../components/MissionStatement';
import TeamProfiles from '../components/TeamProfiles';
import { ArrowUp, Mail, Phone, MapPin } from 'lucide-react';

const AboutPage = () => {
  const [activeSection, setActiveSection] = React.useState('about');
  const [showScrollTop, setShowScrollTop] = React.useState(false);
  const [aboutData, setAboutData] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchAboutData = async () => {
      setLoading(true);
      try {
        // TODO: Connect to the backend API when ready
        // const response = await fetch('http://localhost:8000/api/about');
        // const data = await response.json();
        // setAboutData(data);

        // Using mock data for now
        setTimeout(() => {
          setAboutData({
            companyName: 'UzHotels',
            founded: '2019',
            headquarters: 'Tashkent, Uzbekistan',
            mission: 'Connecting travelers with authentic Uzbek hospitality',
            lastUpdated: new Date().toISOString()
          });
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Failed to fetch about data:', error);
        setLoading(false);
      }
    };

    fetchAboutData();
  }, []);

  React.useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      setShowScrollTop(scrollTop > 500);

      // Update active section based on scroll position
      const sections = ['about', 'mission', 'team'];
      const sectionElements = sections.map(id => document.getElementById(id));
      
      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const element = sectionElements[i];
        if (element && element.offsetTop <= scrollTop + 200) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  const navigationItems = [
    { id: 'about', label: 'About Us', icon: '🏢' },
    { id: 'mission', label: 'Mission & Vision', icon: '🎯' },
    { id: 'team', label: 'Our Team', icon: '👥' }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-teal-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading about information...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sticky Navigation */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <h1 className="text-xl font-bold text-gray-900">About UzHotels</h1>
              <nav className="hidden md:flex space-x-6">
                {navigationItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeSection === item.id
                        ? 'bg-teal-100 text-teal-700'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </nav>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-4 text-sm text-gray-600">
                <div className="flex items-center space-x-1">
                  <MapPin className="h-4 w-4" />
                  <span>Tashkent, Uzbekistan</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Phone className="h-4 w-4" />
                  <span>+998 71 123 4567</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* About Content Section */}
        <section id="about" className="mb-20">
          <AboutContent />
        </section>

        {/* Mission Statement Section */}
        <section id="mission" className="mb-20">
          <MissionStatement />
        </section>

        {/* Team Profiles Section */}
        <section id="team" className="mb-20">
          <TeamProfiles />
        </section>

        {/* Contact Information */}
        <section className="bg-white border border-gray-200 rounded-3xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Get in Touch
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Have questions about our company or want to learn more about partnership opportunities? 
              We'd love to hear from you.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-8 w-8 text-teal-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Email Us</h3>
              <p className="text-gray-600 mb-2">General inquiries and support</p>
              <a href="mailto:info@uzhotels.com" className="text-teal-600 hover:text-teal-700 font-medium">
                info@uzhotels.com
              </a>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Call Us</h3>
              <p className="text-gray-600 mb-2">Available 24/7 for assistance</p>
              <a href="tel:+998711234567" className="text-blue-600 hover:text-blue-700 font-medium">
                +998 71 123 4567
              </a>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Visit Us</h3>
              <p className="text-gray-600 mb-2">Our headquarters in Tashkent</p>
              <p className="text-purple-600 font-medium">
                Amir Temur Square, Tashkent
              </p>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <button className="bg-gradient-to-r from-teal-600 to-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-teal-700 hover:to-blue-700 transition-all duration-200">
              Contact Us Today
            </button>
          </div>
        </section>
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-teal-600 text-white p-3 rounded-full shadow-lg hover:bg-teal-700 transition-colors z-50"
        >
          <ArrowUp className="h-6 w-6" />
        </button>
      )}

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">UzHotels</h3>
              <p className="text-gray-300 mb-4">
                Your trusted partner for discovering exceptional accommodations in Uzbekistan.
              </p>
              <p className="text-sm text-gray-400">
                © 2024 UzHotels. All rights reserved.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#mission" className="hover:text-white transition-colors">Mission & Vision</a></li>
                <li><a href="#team" className="hover:text-white transition-colors">Our Team</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Hotel Booking</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Partner Program</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cultural Experiences</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Travel Support</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <div className="space-y-2 text-gray-300">
                <p>📧 info@uzhotels.com</p>
                <p>📞 +998 71 123 4567</p>
                <p>📍 Tashkent, Uzbekistan</p>
                <div className="flex space-x-4 mt-4">
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">LinkedIn</a>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">Twitter</a>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">Facebook</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AboutPage;