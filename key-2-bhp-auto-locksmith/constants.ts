
import React from 'react';
import { CarKeyIcon, LockIcon, WrenchIcon, ChipIcon, StarIcon, CheckCircleIcon, ClockIcon, TruckIcon } from './components/Icons';

export const CONTACT_INFO = {
    phone: '123-456-7890',
    email: 'service@key2bhp.com',
    address: 'Serving the Greater Metro Area',
};

export const NAV_LINKS = [
    { name: 'Services', href: '#services' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
];

export const SERVICES = [
    {
        icon: React.createElement(CarKeyIcon, { className: "h-12 w-12 text-brand-primary" }),
        title: 'Car Key Replacement',
        description: 'Lost or broke your car key? We can cut and program a new key for any make and model, right on the spot.',
    },
    {
        icon: React.createElement(LockIcon, { className: "h-12 w-12 text-brand-primary" }),
        title: 'Emergency Lockout Service',
        description: 'Locked out of your car? Our fast-response team will get you back in your vehicle without any damage.',
    },
    {
        icon: React.createElement(WrenchIcon, { className: "h-12 w-12 text-brand-primary" }),
        title: 'Ignition Repair & Replacement',
        description: 'Having trouble starting your car? We diagnose and fix ignition switch problems for all vehicle types.',
    },
    {
        icon: React.createElement(ChipIcon, { className: "h-12 w-12 text-brand-primary" }),
        title: 'Key Fob & Remote Programming',
        description: 'We program and replace key fobs, smart keys, and remotes for a fraction of the dealership cost.',
    },
];

export const WHY_CHOOSE_US_POINTS = [
    {
        icon: React.createElement(ClockIcon, { className: "h-10 w-10 text-brand-secondary" }),
        title: '24/7 Emergency Service',
        description: 'We are available around the clock, 365 days a year, because car troubles don\'t wait for business hours.',
    },
    {
        icon: React.createElement(TruckIcon, { className: "h-10 w-10 text-brand-secondary" }),
        title: 'Fast Mobile Response',
        description: 'Our fully-equipped mobile units come to you, wherever you are, saving you time and towing fees.',
    },
    {
        icon: React.createElement(CheckCircleIcon, { className: "h-10 w-10 text-brand-secondary" }),
        title: 'Certified & Insured',
        description: 'Our technicians are highly trained, certified, and insured, ensuring professional and reliable service every time.',
    },
];

export const TESTIMONIALS = [
    {
        quote: "I was locked out of my car at midnight. Key 2 BHP arrived in 20 minutes and had me back on the road in no time. Lifesavers!",
        author: 'Sarah J.',
        location: 'Downtown',
        rating: 5,
    },
    {
        quote: "They replaced my lost key fob for half of what the dealership quoted me. The service was fast, professional, and friendly.",
        author: 'Mike R.',
        location: 'Suburbia',
        rating: 5,
    },
    {
        quote: "Excellent service! The technician was knowledgeable and fixed my ignition problem quickly. Highly recommend this company.",
        author: 'Emily W.',
        location: 'East Side',
        rating: 5,
    },
];
