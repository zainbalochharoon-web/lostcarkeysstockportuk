
import React from 'react';
import { CONTACT_INFO } from '../constants';

export const Hero: React.FC = () => {
  return (
    <section className="relative py-20 md:py-32 bg-cover bg-center" style={{ backgroundImage: "linear-gradient(rgba(17, 24, 39, 0.8), rgba(17, 24, 39, 0.8)), url('https://picsum.photos/1920/1080?random=2')" }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4">
          Fast & Reliable Auto Locksmith
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8">
          Locked out? Lost your keys? We provide 24/7 mobile service to get you back on the road quickly and safely.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
            className="w-full sm:w-auto bg-brand-primary text-dark-bg font-bold py-3 px-8 rounded-lg text-lg hover:bg-yellow-300 transition-transform transform hover:scale-105"
          >
            Call For Immediate Help
          </a>
          <a
            href="#services"
            className="w-full sm:w-auto bg-transparent border-2 border-gray-400 text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-gray-700 hover:border-gray-700 transition-colors"
          >
            Our Services
          </a>
        </div>
      </div>
    </section>
  );
};
