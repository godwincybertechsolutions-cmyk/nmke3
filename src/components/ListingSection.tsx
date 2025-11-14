import React from 'react';
import { Listing } from '../types';
import ListingCard from './ListingCard';

interface ListingSectionProps {
  title: string;
  listings: Listing[];
  buttonText: string;
  bgColor?: string;
}

const ListingSection: React.FC<ListingSectionProps> = ({ title, listings, buttonText, bgColor = 'bg-white' }) => {
  return (
    <section className={`py-16 ${bgColor}`}>
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">{title}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {listings.map((listing: Listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
        <div className="text-center mt-12">
          <button className="bg-brand-orange text-white font-semibold py-3 px-8 rounded-lg hover:bg-brand-orange/90 transition-all duration-300 shadow-lg">
            {buttonText}
          </button>
        </div>
      </div>
    </section>
  );
};

export default ListingSection;
