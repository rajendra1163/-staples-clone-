import React from 'react';
import { brandLogos } from '../data/mockData';

const TrustedBrands = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-blue-600 mb-12">
          TRUSTED BY THE WORLD'S TOP BRANDS
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-8 items-center justify-items-center">
          {brandLogos.map((brand, index) => (
            <div 
              key={index}
              className="w-24 h-24 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110"
            >
              <img 
                src={brand.logo} 
                alt={`${brand.name} Logo`} 
                className="max-w-full max-h-full object-contain filter brightness-0"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBrands;
