
import React from 'react';
import { TESTIMONIALS } from '../constants';
import { StarIcon } from './Icons';

const TestimonialCard: React.FC<{ testimonial: typeof TESTIMONIALS[0] }> = ({ testimonial }) => {
    return (
        <div className="bg-dark-card p-8 rounded-lg shadow-lg flex flex-col h-full">
            <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                    <StarIcon key={i} className="w-5 h-5 text-brand-primary" />
                ))}
            </div>
            <p className="text-gray-300 italic flex-grow">"{testimonial.quote}"</p>
            <div className="mt-6">
                <p className="font-bold text-white">{testimonial.author}</p>
                <p className="text-sm text-gray-500">{testimonial.location}</p>
            </div>
        </div>
    );
};

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-dark-bg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">What Our Customers Say</h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            We pride ourselves on excellent service. Here's what our happy customers have to say.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};
