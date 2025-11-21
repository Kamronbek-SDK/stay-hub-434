import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, User, Menu, X } from 'lucide-react';

const NavigationBar = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-white shadow-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <MapPin className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-800">UzHotels</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">
              Home
            </Link>
            <Link to="/hotels" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">
              Hotels
            </Link>
            <Link to="/destinations" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">
              Destinations
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">
              About
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">
              Contact
            </Link>
          </div>

          {/* User Account */}
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/login" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">
              Sign In
            </Link>
            <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200">
              Sign Up
            </Link>
            <User className="h-6 w-6 text-gray-600 cursor-pointer" />
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={toggleMenu} className="text-gray-700 hover:text-blue-600">
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-100">
              <Link to="/" className="block px-3 py-2 text-gray-700 hover:text-blue-600 font-medium">
                Home
              </Link>
              <Link to="/hotels" className="block px-3 py-2 text-gray-700 hover:text-blue-600 font-medium">
                Hotels
              </Link>
              <Link to="/destinations" className="block px-3 py-2 text-gray-700 hover:text-blue-600 font-medium">
                Destinations
              </Link>
              <Link to="/about" className="block px-3 py-2 text-gray-700 hover:text-blue-600 font-medium">
                About
              </Link>
              <Link to="/contact" className="block px-3 py-2 text-gray-700 hover:text-blue-600 font-medium">
                Contact
              </Link>
              <div className="border-t border-gray-100 pt-4">
                <Link to="/login" className="block px-3 py-2 text-gray-700 hover:text-blue-600 font-medium">
                  Sign In
                </Link>
                <Link to="/register" className="block px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 mx-3 text-center">
                  Sign Up
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default NavigationBar;