import React from 'react';
import { Listing, ListingType } from './types';
import { HomeIcon, KeyIcon, SafariIcon } from './components/IconComponents';

export const FEATURED_PROPERTIES: Listing[] = [
  {
    id: 1,
    type: ListingType.SALE,
    title: 'Luxury Villa in Karen',
    location: 'Nairobi, Kenya',
    price: 'KES 85,000,000',
    imageUrl: 'https://picsum.photos/seed/karen-villa/400/300',
    details: { beds: 5, baths: 6, area: '6,500 sqft' },
    tag: 'Featured'
  },
  {
    id: 3,
    type: ListingType.RENT,
    title: 'Alba Gardens Apartments',
    location: 'Westlands, Nairobi',
    price: 'KES 180,000 / mo',
    imageUrl: 'https://picsum.photos/seed/westlands-apt/400/300',
    details: { beds: 3, baths: 2, area: '2,100 sqft' }
  },
  {
    id: 4,
    type: ListingType.SALE,
    title: 'Beachfront Property in Diani',
    location: 'Diani, Kenya',
    price: 'KES 45,000,000',
    imageUrl: 'https://picsum.photos/seed/diani-beach-house/400/300',
    details: { beds: 4, baths: 4, area: '4,200 sqft' }
  },
  {
    id: 6,
    type: ListingType.SALE,
    title: 'Laurel Hill Apartments',
    location: 'Kileleshwa, Nairobi',
    price: 'KES 25,000,000',
    imageUrl: 'https://picsum.photos/seed/kileleshwa-apt/400/300',
    details: { beds: 3, baths: 3, area: '2,400 sqft' },
    tag: 'New Listing'
  },
  {
    id: 8,
    type: ListingType.RENT,
    title: '108 Riverside Apartments',
    location: 'Riverside, Nairobi',
    price: 'KES 350,000 / mo',
    imageUrl: 'https://picsum.photos/seed/riverside-apt/400/300',
    details: { beds: 4, baths: 5, area: '4,000 sqft' }
  },
   {
    id: 5,
    type: ListingType.RENT,
    title: 'Cozy Cottage in Naivasha',
    location: 'Naivasha, Kenya',
    price: 'KES 95,000 / mo',
    imageUrl: 'https://picsum.photos/seed/naivasha-cottage/400/300',
    details: { beds: 2, baths: 1, area: '1,500 sqft' }
  },
];

export const FEATURED_ADVENTURES: Listing[] = [
    {
    id: 2,
    type: ListingType.TOUR,
    title: 'Maasai Mara Wildebeest Migration Safari',
    location: 'Maasai Mara National Reserve',
    price: 'KES 55,000 / person',
    imageUrl: 'https://picsum.photos/seed/mara-migration/400/300',
    details: { duration: '3 Days' },
    tag: 'Popular'
  },
  {
    id: 7,
    type: ListingType.TOUR,
    title: 'Amboseli Elephant Kingdom Tour',
    location: 'Amboseli National Park',
    price: 'KES 40,000 / person',
    imageUrl: 'https://picsum.photos/seed/amboseli-elephants/400/300',
    details: { duration: '2 Days' }
  },
];


export const CATEGORIES = [
    {
        icon: React.createElement(HomeIcon),
        title: 'Buy a Property',
        description: 'Find your dream home from our curated list of properties for sale.'
    },
    {
        icon: React.createElement(KeyIcon),
        title: 'Rent a Property',
        description: 'Discover the perfect rental property that fits your lifestyle and budget.'
    },
    {
        icon: React.createElement(SafariIcon),
        title: 'Book an Adventure',
        description: 'Explore Kenya\'s breathtaking landscapes with our safari and tour packages.'
    }
];