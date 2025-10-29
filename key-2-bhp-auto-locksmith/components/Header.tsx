
import React from 'react';
import { NAV_LINKS, CONTACT_INFO } from '../constants';
import { CarKeyIcon, PhoneIcon } from './Icons';

export const Header: React.FC = () => {
  return (
    <header className="bg-dark-bg/80 backdrop-blur-sm sticky top-0 z-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#" className="flex items-center space-x-2">
            <CarKeyIcon className="h-8 w-8 text-brand-primary" />
            <span className="text-xl md:text-2xl font-bold text-white tracking-tight">
              Key 2 BHP Auto Locksmith
            </span>
          </a>
          <nav className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-300 hover:text-brand-primary transition-colors duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>
          <div className="hidden md:block">
             <a 
              href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
              className="flex items-center space-x-2 bg-brand-secondary text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
             >
                <PhoneIcon className="w-5 h-5"/>
                <span>{CONTACT_INFO.phone}</span>
             </a>
          </div>
        </div>
      </div>
    </header>
  );
};
