import React, { useState } from 'react';
import { featuredProducts } from '../data/mockData';
import { Button } from '../components/ui/button';

const FeaturedProducts = () => {
  const [displayCount, setDisplayCount] = useState(12);

  const loadMore = () => {
    setDisplayCount(prev => Math.min(prev + 12, featuredProducts.length));
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
          Customize it all — from soaring drones to house plants!
        </h2>
        <p className="text-center text-gray-600 mb-12 text-lg">
          Bring your brand outside the box with these unique picks for custom merchandise.
        </p>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {featuredProducts.slice(0, displayCount).map((product) => (
            <a
              key={product.id}
              href={`/product/${product.id}`}
              className="group bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="aspect-square overflow-hidden bg-gray-100">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-4">
                <h3 className="text-sm text-gray-800 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                  {product.name}
                </h3>
                <p className="text-lg font-bold text-gray-900">
                  ${product.price.toFixed(2)}
                </p>
              </div>
            </a>
          ))}
        </div>

        {displayCount < featuredProducts.length && (
          <div className="text-center mt-12">
            <Button 
              onClick={loadMore}
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8"
            >
              Load More Products
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProducts;
