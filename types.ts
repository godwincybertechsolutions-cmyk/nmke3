
export enum ListingType {
  SALE = 'For Sale',
  RENT = 'For Rent',
  TOUR = 'Tour'
}

export interface Listing {
  id: number;
  type: ListingType;
  title: string;
  location: string;
  price: string;
  imageUrl: string;
  details: {
    beds?: number;
    baths?: number;
    area?: string;
    duration?: string;
  };
  tag?: string;
}
