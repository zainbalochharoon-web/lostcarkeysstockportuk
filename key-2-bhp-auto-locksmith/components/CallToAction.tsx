
import React from 'react';
import { CONTACT_INFO } from '../constants';

export const CallToAction: React.FC = () => {
  return (
    <section className="bg-brand-secondary">
      <div className="container mx-auto max-w-4xl py-12 px-4 sm:px-6 lg:py-16 lg:px-8 text-center">
        <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          <span className="block">Stranded? Need help now?</span>
          <span className="block text-brand-primary">Don't hesitate, call us.</span>
        </h2>
        <p className="mt-4 text-lg leading-6 text-gray-200">
          Our team is on standby 24/7 to provide fast, professional assistance.
        </p>
        <div className="mt-8">
          <a
            href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
            className="inline-block bg-brand-primary text-dark-bg font-bold py-4 px-10 rounded-lg text-xl hover:bg-yellow-300 transition-transform transform hover:scale-105 shadow-lg"
          >
            Call {CONTACT_INFO.phone}
          </a>
        </div>
      </div>
    </section>
  );
};
