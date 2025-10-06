import React, { useState } from 'react';
import { Search, User, ShoppingCart, Menu, ChevronDown } from 'lucide-react';
import { Button } from '../components/ui/button';

const Header = () => {
  const [showShopMenu, setShowShopMenu] = useState(false);

  return (
    <header className="w-full">
      {/* Top Banner */}
      <div className="bg-blue-600 text-white text-center py-2 text-sm">
        Layer Up & Save! <span className="font-bold">10% Off Jackets</span> - Use Code LAYERUP10
      </div>

      {/* Main Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <div className="flex items-center space-x-8">
              <a href="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-red-600 rounded"></div>
                <div className="flex flex-col">
                  <span className="text-red-600 font-bold text-xl">Staples</span>
                  <span className="text-sm text-gray-600">Promotional Products</span>
                </div>
              </a>

              {/* Navigation */}
              <nav className="hidden md:flex items-center space-x-6">
                <div 
                  className="relative"
                  onMouseEnter={() => setShowShopMenu(true)}
                  onMouseLeave={() => setShowShopMenu(false)}
                >
                  <button className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 font-medium">
                    <span>Shop</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  
                  {showShopMenu && (
                    <div className="absolute top-full left-0 mt-2 w-64 bg-white shadow-lg rounded-lg p-4 z-50">
                      <a href="/all" className="block py-2 hover:text-blue-600">All Products</a>
                      <a href="/24-hour" className="block py-2 hover:text-blue-600">24-Hour Production</a>
                      <a href="/apparel" className="block py-2 hover:text-blue-600">Custom Apparel</a>
                      <a href="/drinkware" className="block py-2 hover:text-blue-600">Custom Drinkware</a>
                      <a href="/tech" className="block py-2 hover:text-blue-600">Custom Tech</a>
                    </div>
                  )}
                </div>
                <a href="/help-me-pick" className="text-gray-700 hover:text-blue-600 font-medium">Help Me Pick</a>
              </nav>
            </div>

            {/* Search and Icons */}
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center bg-gray-100 rounded-lg px-4 py-2 w-80">
                <Search className="w-5 h-5 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search" 
                  className="bg-transparent ml-2 w-full outline-none text-sm"
                />
              </div>
              <button className="text-gray-700 hover:text-blue-600">
                <User className="w-6 h-6" />
              </button>
              <button className="text-gray-700 hover:text-blue-600">
                <ShoppingCart className="w-6 h-6" />
              </button>
              <button className="md:hidden text-gray-700">
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Secondary Navigation */}
      <div className="bg-gray-50 border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-3 text-sm">
            <div className="text-gray-600">
              Get answers, ideas or help: <a href="/contact" className="text-blue-600 underline hover:text-blue-700">Contact Us</a>
            </div>
            <nav className="hidden md:flex items-center space-x-6 text-gray-700">
              <a href="/24-hour-production" className="hover:text-blue-600">24-Hour Production</a>
              <a href="/best-sellers" className="hover:text-blue-600">Best Sellers</a>
              <a href="/closeouts" className="hover:text-blue-600">Closeouts</a>
              <a href="/our-story" className="hover:text-blue-600">Our Story</a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
