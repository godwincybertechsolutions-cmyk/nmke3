import React from 'react';
import { FacebookIcon, TwitterIcon, InstagramIcon, LinkedInIcon } from './IconComponents';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold mb-4">New <span className="text-brand-orange">Manyatta</span></h3>
            <p className="text-gray-400">
              Your trusted partner in Kenyan real estate and tourism. We are dedicated to providing exceptional service and unforgettable experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-brand-orange transition-colors">Properties for Sale</a></li>
              <li><a href="#" className="hover:text-brand-orange transition-colors">Properties for Rent</a></li>
              <li><a href="#" className="hover:text-brand-orange transition-colors">Tours & Safaris</a></li>
              <li><a href="#" className="hover:text-brand-orange transition-colors">List your Property</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-gray-400">
              <li>123 Biashara Street, Nairobi</li>
              <li>Email: info@newmanyatta.co.ke</li>
              <li>Phone: +254 700 123 456</li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-brand-orange"><FacebookIcon /></a>
              <a href="#" className="text-gray-400 hover:text-brand-orange"><TwitterIcon /></a>
              <a href="#" className="text-gray-400 hover:text-brand-orange"><InstagramIcon /></a>
              <a href="#" className="text-gray-400 hover:text-brand-orange"><LinkedInIcon /></a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-800 pt-6 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} New Manyatta Kenya. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
