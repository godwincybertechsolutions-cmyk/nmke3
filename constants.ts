
import React from 'react';
import { Listing, ListingType } from './types';
import { HomeIcon, KeyIcon, SafariIcon } from './components/IconComponents';

export const FEATURED_LISTINGS: Listing[] = [
  {
    id: 1,
    type: ListingType.SALE,
    title: 'Luxury Villa in Karen',
    location: 'Nairobi, Kenya',
    price: 'KES 85,000,000',
    imageUrl: 'https://picsum.photos/seed/villa1/400/300',
    details: { beds: 5, baths: 6, area: '6,500 sqft' },
    tag: 'Featured'
  },
  {
    id: 2,
    type: ListingType.TOUR,
    title: 'Maasai Mara Wildebeest Migration Safari',
    location: 'Maasai Mara National Reserve',
    price: 'KES 55,000 / person',
    imageUrl: 'https://picsum.photos/seed/safari1/400/300',
    details: { duration: '3 Days' },
    tag: 'Popular'
  },
  {
    id: 3,
    type: ListingType.RENT,
    title: 'Alba Gardens Apartments',
    location: 'Westlands, Nairobi',
    price: 'KES 180,000 / mo',
    imageUrl: 'https://picsum.photos/seed/apt1/400/300',
    details: { beds: 3, baths: 2, area: '2,100 sqft' }
  },
  {
    id: 4,
    type: ListingType.SALE,
    title: 'Beachfront Property in Diani',
    location: 'Diani, Kenya',
    price: 'KES 45,000,000',
    imageUrl: 'https://picsum.photos/seed/beach1/400/300',
    details: { beds: 4, baths: 4, area: '4,200 sqft' }
  },
  {
    id: 5,
    type: ListingType.RENT,
    title: 'Cozy Cottage in Naivasha',
    location: 'Naivasha, Kenya',
    price: 'KES 95,000 / mo',
    imageUrl: 'https://picsum.photos/seed/cottage1/400/300',
    details: { beds: 2, baths: 1, area: '1,500 sqft' }
  },
  {
    id: 6,
    type: ListingType.SALE,
    title: 'Laurel Hill Apartments',
    location: 'Kileleshwa, Nairobi',
    price: 'KES 25,000,000',
    imageUrl: 'https://picsum.photos/seed/apt2/400/300',
    details: { beds: 3, baths: 3, area: '2,400 sqft' },
    tag: 'New Listing'
  },
  {
    id: 7,
    type: ListingType.TOUR,
    title: 'Amboseli Elephant Kingdom Tour',
    location: 'Amboseli National Park',
    price: 'KES 40,000 / person',
    imageUrl: 'https://picsum.photos/seed/safari2/400/300',
    details: { duration: '2 Days' }
  },
  {
    id: 8,
    type: ListingType.RENT,
    title: '108 Riverside Apartments',
    location: 'Riverside, Nairobi',
    price: 'KES 350,000 / mo',
    imageUrl: 'https://picsum.photos/seed/penthouse1/400/300',
    details: { beds: 4, baths: 5, area: '4,000 sqft' }
  }
];

export const CATEGORIES = [
    {
        icon: React.createElement(HomeIcon),
        title: 'Properties for Sale',
        description: 'Find your dream home from our curated list of properties for sale.'
    },
    {
        icon: React.createElement(KeyIcon),
        title: 'Properties for Rent',
        description: 'Discover the perfect rental property that fits your lifestyle and budget.'
    },
    {
        icon: React.createElement(SafariIcon),
        title: 'Tours & Safaris',
        description: 'Explore Kenya\'s breathtaking landscapes and wildlife with our safari packages.'
    }
];
