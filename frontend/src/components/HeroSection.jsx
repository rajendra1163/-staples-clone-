import React from 'react';
import { Button } from '../components/ui/button';

const HeroSection = () => {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700" style={{ minHeight: '600px' }}>
      {/* Abstract Background Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Product Images */}
          <div className="flex-1 flex items-center justify-center gap-4">
            <div className="transform -rotate-6 hover:rotate-0 transition-transform duration-300">
              <img 
                src="https://images.unsplash.com/photo-1622445272461-c6580cab8755?w=300&h=300&fit=crop" 
                alt="Custom T-Shirt" 
                className="w-64 h-64 object-cover rounded-lg shadow-2xl"
              />
            </div>
            <div className="space-y-4">
              <div className="transform rotate-6 hover:rotate-0 transition-transform duration-300">
                <img 
                  src="https://images.unsplash.com/photo-1517842645767-c639042777db?w=200&h=200&fit=crop" 
                  alt="Custom Notebook" 
                  className="w-40 h-40 object-cover rounded-lg shadow-2xl"
                />
              </div>
              <div className="transform rotate-6 hover:rotate-0 transition-transform duration-300">
                <img 
                  src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=200&h=200&fit=crop" 
                  alt="Custom Water Bottle" 
                  className="w-40 h-40 object-cover rounded-lg shadow-2xl"
                />
              </div>
            </div>
          </div>

          {/* Hero Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 relative">
              {/* Free Setup Badge */}
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 lg:left-auto lg:right-8 lg:translate-x-0">
                <div className="bg-yellow-400 text-black font-bold px-6 py-3 rounded-full shadow-lg transform hover:scale-105 transition-transform">
                  + FREE SETUP
                </div>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 mt-4">
                Give your brand a lift.
              </h1>
              
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                <span className="font-bold">Staples is way more than office supplies.</span> Win minds and marketplaces with customized apparel, drinkware, electronics and more. That was Easy!
              </p>

              <Button 
                size="lg"
                className="bg-red-500 hover:bg-red-600 text-white font-bold text-lg px-8 py-6 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                Shop Custom Promo
              </Button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
