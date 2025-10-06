import React from 'react';
import { BadgeCheck, DollarSign, User, Star } from 'lucide-react';
import { promises } from '../data/mockData';

const iconMap = {
  'badge-check': BadgeCheck,
  'dollar-sign': DollarSign,
  'user': User,
  'star': Star
};

const colorMap = {
  'text-orange-500': 'text-orange-500 bg-orange-100',
  'text-blue-500': 'text-blue-500 bg-blue-100',
  'text-yellow-500': 'text-yellow-500 bg-yellow-100'
};

const PromiseSection = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
          Our Promise
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {promises.map((promise) => {
            const IconComponent = iconMap[promise.icon];
            const colorClass = colorMap[promise.color];
            
            return (
              <div 
                key={promise.id}
                className="bg-white rounded-xl shadow-md p-8 text-center hover:shadow-xl transition-shadow duration-300"
              >
                <div className={`w-20 h-20 ${colorClass} rounded-full flex items-center justify-center mx-auto mb-6`}>
                  <IconComponent className={`w-10 h-10 ${promise.color}`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {promise.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {promise.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PromiseSection;
