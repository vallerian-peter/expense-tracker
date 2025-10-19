'use client';

import React, { useState } from 'react';
import { FaArrowTrendUp, FaBars, FaX } from 'react-icons/fa6';
import { Button } from '@/components/ui/button';

const LandingNavbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="sticky top-0 z-50 w-full py-4">
      <div className="w-full px-[10%]">
        <div className="bg-blue-500/20 backdrop-blur supports-[backdrop-filter]:bg-blue-500/20 rounded-md flex h-16 items-center justify-between gap-4 px-6">
          {/* Left side - Logo */}
          <div className="flex items-center space-x-2">
            <div className="bg-blue-500 p-2 rounded flex items-center justify-center">
              <FaArrowTrendUp size={16} color="#fff" />
            </div>
            <span className="font-bold text-xl text-white">ExpenseTracker</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {/* Navigation Links */}
            <nav className="flex items-center gap-6">
              <a href="#" className="text-white hover:text-blue-400 transition-colors">
                Home
              </a>
              <a href="#" className="text-white hover:text-blue-400 transition-colors">
                About
              </a>
              <a href="#" className="text-white hover:text-blue-400 transition-colors">
                Services
              </a>
              <a href="#" className="text-white hover:text-blue-400 transition-colors">
                Contact
              </a>
            </nav>

            {/* Sign In Button */}
            <Button 
              variant="outline" 
              className="border-blue-600 text-white hover:bg-blue-600 hover:text-white"
              onClick={() => window.location.href = '/screens/auth/signin'}
            >
              Sign In
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white hover:text-blue-400 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <FaX size={20} /> : <FaBars size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-blue-500/20 backdrop-blur supports-[backdrop-filter]:bg-blue-500/20 rounded-md mt-2 p-4">
            <nav className="flex flex-col space-y-4">
              <a 
                href="#" 
                className="text-white hover:text-blue-400 transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </a>
              <a 
                href="#" 
                className="text-white hover:text-blue-400 transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </a>
              <a 
                href="#" 
                className="text-white hover:text-blue-400 transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Services
              </a>
              <a 
                href="#" 
                className="text-white hover:text-blue-400 transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </a>
              <div className="pt-2">
                <Button 
                  variant="outline" 
                  className="w-full border-blue-600 text-white hover:bg-blue-600 hover:text-white"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    window.location.href = '/screens/auth/signin';
                  }}
                >
                  Sign In
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </div>
  );
};

export default LandingNavbar;
