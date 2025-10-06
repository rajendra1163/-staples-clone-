import React from 'react';
import { Clock, ArrowDown, DollarSign } from 'lucide-react';
import { quickShopOptions } from '../data/mockData';
import { Button } from '../components/ui/button';

const iconMap = {
  'clock': Clock,
  'arrow-down': ArrowDown,
  'dollar-sign': DollarSign
};

const QuickShop = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Start your journey from boring to branded.
          </h2>
          <p className="text-xl text-gray-600">
            Add brand personality & color to everyday items!
          </p>
        </div>

        <div className="flex justify-center mb-12">
          <Button 
            size="lg"
            className="bg-red-500 hover:bg-red-600 text-white font-bold text-lg px-10 py-6 rounded-lg shadow-lg transform hover:scale-105 transition-all"
          >
            Shop Custom Products
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickShopOptions.map((option) => {
            const IconComponent = iconMap[option.icon];
            return (
              <a
                key={option.id}
                href={option.link}
                className="group bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 p-8 text-center transform hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-500 transition-colors">
                  <IconComponent className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-bold text-lg text-gray-800 group-hover:text-blue-600 transition-colors">
                  {option.title}
                </h3>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default QuickShop;
