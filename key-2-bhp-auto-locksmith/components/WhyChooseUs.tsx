
import React from 'react';
import { WHY_CHOOSE_US_POINTS } from '../constants';

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-us" className="py-16 sm:py-24 bg-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="lg:pr-8">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Why Choose Key 2 BHP?</h2>
            <p className="mt-4 text-lg text-gray-300">
              When you're in a tough spot, you need a locksmith you can trust. We are committed to providing top-quality service with speed and professionalism.
            </p>
            <div className="mt-8 space-y-6">
              {WHY_CHOOSE_US_POINTS.map((point, index) => (
                <div key={index} className="flex items-start">
                  <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-md bg-dark-card text-white">
                    {point.icon}
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-medium text-white">{point.title}</h3>
                    <p className="mt-1 text-gray-400">{point.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden lg:block">
            <img 
              src="https://picsum.photos/600/500?random=3" 
              alt="Professional auto locksmith at work" 
              className="rounded-lg shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
