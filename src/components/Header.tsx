import React, { useState } from 'react';
import { MenuIcon, XIcon } from './IconComponents';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Buy', href: '#' },
    { name: 'Rent', href: '#' },
    { name: 'Apartments', href: '#' },
    { name: 'Adventures', href: '#' },
    { name: 'About Us', href: '#' },
    { name: 'Contact', href: '#' },
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          <a href="#" className="flex items-center">
            <div className="bg-black p-1 rounded-md shadow-lg">
              <img src="https://i.imgur.com/30WLHln.png" alt="New Manyatta Logo" className="h-10" />
            </div>
            <span className="text-xl font-bold text-gray-800 ml-3 hidden sm:inline">
              New <span className="text-brand-orange">Manyatta</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-gray-600 hover:text-brand-orange transition-colors duration-300 font-medium">
                {link.name}
              </a>
            ))}
          </nav>
          
          <div className="hidden md:flex items-center space-x-4">
             <button className="bg-brand-orange text-white font-semibold py-2 px-6 rounded-lg hover:bg-brand-orange/90 transition-all duration-300">
                List your Property
              </button>
          </div>
          

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-800 focus:outline-none">
              {isMenuOpen ? <XIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden mt-4">
            <nav className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="text-gray-600 hover:text-brand-orange transition-colors duration-300 font-medium py-2">
                  {link.name}
                </a>
              ))}
              <button className="bg-brand-orange text-white font-semibold py-2 px-4 rounded-lg hover:bg-brand-orange/90 transition-all duration-300 w-full mt-4">
                List your Property
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;