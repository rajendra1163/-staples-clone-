import React from 'react';
import { Button } from '../components/ui/button';

const AboutSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 text-center max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          We are the Brand Love, Built Better, Together™ company.
        </h2>
        <p className="text-xl text-gray-600 mb-8 leading-relaxed">
          We help clients around the world harness the power of custom merchandise to build better brands, business results and cultures.
        </p>
        <Button 
          size="lg"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-10 py-6 text-lg rounded-lg shadow-lg transform hover:scale-105 transition-all"
        >
          Learn More
        </Button>
      </div>
    </section>
  );
};

export default AboutSection;
