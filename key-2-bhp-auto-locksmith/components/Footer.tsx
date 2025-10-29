
import React from 'react';
import { CONTACT_INFO } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-gray-900">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-lg font-semibold text-white">Key 2 BHP Auto Locksmith</h3>
            <p className="mt-2 text-gray-400">Your trusted partner on the road.</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Contact Us</h3>
            <ul className="mt-2 space-y-1 text-gray-400">
              <li>
                <a href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`} className="hover:text-brand-primary">
                  Phone: {CONTACT_INFO.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-brand-primary">
                  Email: {CONTACT_INFO.email}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Service Area</h3>
            <p className="mt-2 text-gray-400">{CONTACT_INFO.address}</p>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-800 pt-8 text-center">
          <p className="text-base text-gray-500">
            &copy; {new Date().getFullYear()} Key 2 BHP Auto Locksmith. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
