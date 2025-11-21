import React from 'react';
import ContactForm from '../components/ContactForm';
import AddressInfo from '../components/AddressInfo';
import SocialMediaLinks from '../components/SocialMediaLinks';
import { ArrowUp, MessageCircle, Clock, Users, Award, CheckCircle, Phone, Mail } from 'lucide-react';

const ContactPage = () => {
  const [activeTab, setActiveTab] = React.useState('contact');
  const [showScrollTop, setShowScrollTop] = React.useState(false);
  const [contactData, setContactData] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [faqExpanded, setFaqExpanded] = React.useState(null);

  React.useEffect(() => {
    const fetchContactData = async () => {
      setLoading(true);
      try {
        // TODO: Connect to the backend API when ready
        // const response = await fetch('http://localhost:8000/api/contact');
        // const data = await response.json();
        // setContactData(data);

        // Using mock data for now
        setTimeout(() => {
          setContactData({
            supportHours: {
              weekdays: '9:00 AM - 6:00 PM',
              weekends: '10:00 AM - 4:00 PM',
              timezone: 'GMT+5 (Uzbekistan Time)'
            },
            responseTime: '2-4 hours',
            languages: ['English', 'Uzbek', 'Russian', 'Turkish'],
            departments: {
              general: 'info@uzhotels.com',
              support: 'support@uzhotels.com',
              partnerships: 'partners@uzhotels.com',
              media: 'media@uzhotels.com'
            }
          });
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Failed to fetch contact data:', error);
        setLoading(false);
      }
    };

    fetchContactData();
  }, []);

  React.useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      setShowScrollTop(scrollTop > 500);

      // Update active tab based on scroll position
      const sections = ['contact', 'locations', 'social'];
      const sectionElements = sections.map(id => document.getElementById(id));
      
      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const element = sectionElements[i];
        if (element && element.offsetTop <= scrollTop + 200) {
          setActiveTab(sections[i]);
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

  const navigationTabs = [
    { id: 'contact', label: 'Contact Form', icon: MessageCircle },
    { id: 'locations', label: 'Our Locations', icon: '📍' },
    { id: 'social', label: 'Social Media', icon: '📱' }
  ];

  const supportFeatures = [
    {
      icon: Clock,
      title: 'Fast Response',
      description: 'We respond to all inquiries within 2-4 hours during business days',
      color: 'text-teal-600'
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Our multilingual support team has extensive knowledge of Uzbekistan',
      color: 'text-blue-600'
    },
    {
      icon: Award,
      title: '24/7 Emergency',
      description: 'Emergency support available round the clock for urgent travel matters',
      color: 'text-purple-600'
    }
  ];

  const quickContacts = [
    {
      type: 'General Inquiries',
      icon: Mail,
      contact: 'info@uzhotels.com',
      description: 'Questions about our services and hotels',
      action: 'mailto:info@uzhotels.com'
    },
    {
      type: 'Booking Support',
      icon: Phone,
      contact: '+998 71 123 4567',
      description: 'Help with reservations and bookings',
      action: 'tel:+998711234567'
    },
    {
      type: 'Partnership',
      icon: Mail,
      contact: 'partners@uzhotels.com',
      description: 'Hotel partnerships and business opportunities',
      action: 'mailto:partners@uzhotels.com'
    }
  ];

  const faqs = [
    {
      question: 'What are your customer service hours?',
      answer: 'Our customer service team is available Monday-Friday 9:00 AM - 6:00 PM, and weekends 10:00 AM - 4:00 PM (GMT+5 Uzbekistan Time). For emergencies, we provide 24/7 support.'
    },
    {
      question: 'How quickly do you respond to inquiries?',
      answer: 'We typically respond to all inquiries within 2-4 hours during business hours. For urgent matters, we have emergency contact numbers available 24/7.'
    },
    {
      question: 'Do you offer support in multiple languages?',
      answer: 'Yes! Our team provides support in English, Uzbek, Russian, and Turkish. We can also arrange interpretation services for other languages upon request.'
    },
    {
      question: 'Can I visit your offices in person?',
      answer: 'Absolutely! We have offices in Tashkent, Samarkand, and Bukhara. Please check our office hours and consider making an appointment for personalized service.'
    },
    {
      question: 'How can I become a hotel partner?',
      answer: 'We\'d love to work with quality hotels across Uzbekistan. Please contact our partnership team at partners@uzhotels.com or fill out our contact form with "Partnership" as the subject.'
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-teal-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading contact information...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-teal-600 to-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <MessageCircle className="h-16 w-16 mx-auto mb-6 opacity-90" />
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Get in Touch
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto mb-8">
            We're here to help you discover the perfect accommodation in Uzbekistan. 
            Reach out to us anytime!
          </p>
          <div className="flex items-center justify-center space-x-6 text-sm">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5" />
              <span>24/7 Emergency Support</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5" />
              <span>Multilingual Team</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5" />
              <span>Fast Response</span>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Navigation */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <nav className="flex space-x-6">
              {navigationTabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => scrollToSection(tab.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeTab === tab.id
                        ? 'bg-teal-100 text-teal-700'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    {typeof Icon === 'string' ? (
                      <span className="text-lg">{Icon}</span>
                    ) : (
                      <Icon className="h-4 w-4" />
                    )}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
            
            <div className="hidden md:flex items-center space-x-4 text-sm text-gray-600">
              <Clock className="h-4 w-4" />
              <span>Response time: 2-4 hours</span>
            </div>
          </div>
        </div>
      </div>

      {/* Support Features */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {supportFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className={`h-8 w-8 ${feature.color}`} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Contacts */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            {quickContacts.map((contact, index) => {
              const Icon = contact.icon;
              return (
                <a
                  key={index}
                  href={contact.action}
                  className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300 block"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                      <Icon className="h-6 w-6 text-teal-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900">{contact.type}</h3>
                      <p className="text-teal-600 font-medium">{contact.contact}</p>
                      <p className="text-sm text-gray-600">{contact.description}</p>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Contact Form Section */}
        <section id="contact" className="mb-20">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
            
            {/* FAQ Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h3>
                <div className="space-y-4">
                  {faqs.map((faq, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg">
                      <button
                        onClick={() => setFaqExpanded(faqExpanded === index ? null : index)}
                        className="w-full px-4 py-3 text-left font-medium text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
                      >
                        {faq.question}
                      </button>
                      {faqExpanded === index && (
                        <div className="px-4 pb-3 text-sm text-gray-600 leading-relaxed">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Address Info Section */}
        <section id="locations" className="mb-20">
          <AddressInfo />
        </section>

        {/* Social Media Section */}
        <section id="social" className="mb-20">
          <SocialMediaLinks />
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

      {/* Footer CTA */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <MessageCircle className="h-12 w-12 mx-auto mb-4 opacity-80" />
          <h2 className="text-2xl font-bold mb-4">Still Have Questions?</h2>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Our team is ready to help you plan your perfect stay in Uzbekistan. 
            Don't hesitate to reach out!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-teal-600 text-white px-8 py-3 rounded-lg hover:bg-teal-700 transition-colors font-semibold"
            >
              Send us a Message
            </button>
            <a
              href="tel:+998711234567"
              className="border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white hover:text-gray-800 transition-colors font-semibold"
            >
              Call Now: +998 71 123 4567
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ContactPage;