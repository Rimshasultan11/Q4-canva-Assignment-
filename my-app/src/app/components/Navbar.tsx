"use client";

import { useState } from 'react';
import Link from 'next/link';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: '#', label: 'Design' },
    { href: '#', label: 'Product' },
    { href: '#', label: 'Plans' },
    { href: '#', label: 'Business' },
    { href: '#', label: 'Education' },
    { href: '#', label: 'Help' },
  ];

  return (
    <header className="absolute top-0 left-0 w-full z-10 animate-fade-in-down">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center">
          <Link href="/" className="text-3xl font-bold font-[Pacifico] text-white">
            Canva
          </Link>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href} className="text-white text-opacity-80 hover:text-opacity-100 transition-opacity">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <button className="text-white border border-white rounded-md px-4 py-2 text-sm font-semibold hover:bg-white hover:text-canva-purple transition-colors">
            Log in
          </button>
          <button className="bg-white text-canva-purple rounded-md px-4 py-2 text-sm font-semibold hover:bg-opacity-90 transition-colors">
            Sign up
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-black bg-opacity-50 backdrop-blur-sm rounded-lg mx-4">
          <ul className="flex flex-col items-center space-y-4 py-4">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="text-white hover:text-opacity-80 transition-opacity">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col items-center space-y-4 pb-4">
            <button className="text-white border border-white rounded-md px-6 py-2 text-sm font-semibold w-3/4">
              Log in
            </button>
            <button className="bg-white text-canva-purple rounded-md px-6 py-2 text-sm font-semibold w-3/4">
              Sign up
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
