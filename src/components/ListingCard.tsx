import React from 'react';
import { Listing } from '../types';
import { BedIcon, BathIcon, AreaIcon, PinIcon, DurationIcon, VerifiedIcon } from './IconComponents';

interface ListingCardProps {
  listing: Listing;
}

const ListingCard: React.FC<ListingCardProps> = ({ listing }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden group transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
      <div className="relative">
        <img className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105" src={listing.imageUrl} alt={listing.title} />
        {listing.tag && (
          <div className="absolute top-3 left-3 bg-black/70 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm">
            {listing.tag}
          </div>
        )}
        <div className="absolute bottom-0 left-0 bg-brand-orange text-white text-sm font-semibold px-4 py-1 rounded-tr-lg">
          {listing.type}
        </div>
      </div>
      <div className="p-4 flex flex-col h-full">
        <div className="flex items-start justify-between">
            <h3 className="text-lg font-bold text-gray-900 mb-1 leading-tight flex-1 pr-2">{listing.title}</h3>
            {listing.tag === 'Featured' && <VerifiedIcon className="w-6 h-6 text-green-500 flex-shrink-0" />}
        </div>
        <div className="flex items-center text-gray-500 text-sm mb-3">
          <PinIcon />
          <span className="ml-1.5">{listing.location}</span>
        </div>
        
        <p className="text-2xl font-extrabold text-brand-orange mb-4 mt-auto">{listing.price}</p>
        
        <div className="flex items-center justify-start text-sm text-gray-700 border-t pt-3 space-x-4">
          {listing.details.beds && (
            <div className="flex items-center" title={`${listing.details.beds} beds`}>
              <BedIcon />
              <span className="ml-1.5 font-medium">{listing.details.beds}</span>
            </div>
          )}
          {listing.details.baths && (
            <div className="flex items-center" title={`${listing.details.baths} baths`}>
              <BathIcon />
              <span className="ml-1.5 font-medium">{listing.details.baths}</span>
            </div>
          )}
          {listing.details.area && (
            <div className="flex items-center" title={`Area: ${listing.details.area}`}>
              <AreaIcon />
              <span className="ml-1.5 font-medium">{listing.details.area}</span>
            </div>
          )}
          {listing.details.duration && (
             <div className="flex items-center" title={`Duration: ${listing.details.duration}`}>
              <DurationIcon />
              <span className="ml-1.5 font-medium">{listing.details.duration}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ListingCard;