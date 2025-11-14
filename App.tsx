
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ListingCard from './components/ListingCard';
import CategoryCard from './components/CategoryCard';
import Footer from './components/Footer';
import { FEATURED_LISTINGS, CATEGORIES } from './constants';
import { Listing } from './types';
import { SelectionIcon, ExpertiseIcon, SupportIcon } from './components/IconComponents';

const App: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      <Header />
      <main>
        <Hero />
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Find Your Next Adventure</h2>
            <p className="text-gray-600 mb-12">Whether a home or a holiday, your journey starts here.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {CATEGORIES.map((category) => (
                <CategoryCard
                  key={category.title}
                  icon={category.icon}
                  title={category.title}
                  description={category.description}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-6">
              <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-gray-800">Why Choose New Manyatta?</h2>
                  <p className="text-gray-600 mt-2">Your premier partner for property and travel in Kenya.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
                  <div className="p-6">
                      <div className="flex items-center justify-center h-16 w-16 mx-auto bg-[#DD5536]/10 text-[#DD5536] rounded-full mb-4">
                          <SelectionIcon />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">Vast Selection</h3>
                      <p className="text-gray-600">From city apartments to serene safari lodges, we offer a diverse portfolio of properties and tours to suit every taste and budget.</p>
                  </div>
                  <div className="p-6">
                      <div className="flex items-center justify-center h-16 w-16 mx-auto bg-[#DD5536]/10 text-[#DD5536] rounded-full mb-4">
                          <ExpertiseIcon />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">Local Expertise</h3>
                      <p className="text-gray-600">Our team possesses deep knowledge of the Kenyan market, ensuring you get the best advice and deals available.</p>
                  </div>
                  <div className="p-6">
                      <div className="flex items-center justify-center h-16 w-16 mx-auto bg-[#DD5536]/10 text-[#DD5536] rounded-full mb-4">
                          <SupportIcon />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">End-to-End Support</h3>
                      <p className="text-gray-600">We guide you through every step, from your initial search to closing the deal, making your experience seamless and stress-free.</p>
                  </div>
              </div>
          </div>
        </section>
        
        <section className="py-16">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Featured Listings</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {FEATURED_LISTINGS.map((listing: Listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
            <div className="text-center mt-12">
              <button className="bg-[#DD5536] text-white font-semibold py-3 px-8 rounded-lg hover:bg-orange-700 transition-all duration-300 shadow-lg">
                View All Listings
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
