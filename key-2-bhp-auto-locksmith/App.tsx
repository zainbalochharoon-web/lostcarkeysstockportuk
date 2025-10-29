
import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Testimonials } from './components/Testimonials';
import { CallToAction } from './components/CallToAction';
import { Footer } from './components/Footer';
import { PhoneIcon } from './components/Icons';
import { CONTACT_INFO } from './constants';

const App: React.FC = () => {
  return (
    <div className="bg-dark-bg text-gray-200 font-sans antialiased">
      <Header />
      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <Testimonials />
        <CallToAction />
      </main>
      <Footer />
      {/* Sticky Call Now button for mobile */}
      <a
        href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
        className="fixed bottom-4 right-4 z-50 flex items-center justify-center w-16 h-16 bg-brand-primary text-dark-bg rounded-full shadow-lg md:hidden hover:bg-yellow-300 transition-colors"
        aria-label="Call Now"
      >
        <PhoneIcon className="w-8 h-8" />
      </a>
    </div>
  );
};

export default App;
