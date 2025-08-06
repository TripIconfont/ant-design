import React, { useState } from 'react';
import { Menu, X, User, Globe } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm border-b border-gray-100">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Globe className="h-8 w-8 text-primary-600" />
            <span className="text-xl font-bold text-gray-900">Wanderlust</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#destinations" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
              Destinations
            </a>
            <a href="#trips" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
              Trips
            </a>
            <a href="#experiences" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
              Experiences
            </a>
            <a href="#about" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
              About
            </a>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="btn-secondary">
              Sign In
            </button>
            <button className="btn-primary">
              Sign Up
            </button>
            <button className="p-2 text-gray-700 hover:text-primary-600 transition-colors">
              <User className="h-5 w-5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-700 hover:text-primary-600 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <nav className="flex flex-col space-y-4">
              <a href="#destinations" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                Destinations
              </a>
              <a href="#trips" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                Trips
              </a>
              <a href="#experiences" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                Experiences
              </a>
              <a href="#about" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                About
              </a>
              <div className="flex flex-col space-y-2 pt-4">
                <button className="btn-secondary w-full">
                  Sign In
                </button>
                <button className="btn-primary w-full">
                  Sign Up
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;