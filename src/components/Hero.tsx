import React, { useState } from 'react';
import { SearchIcon } from './IconComponents';

type SearchTab = 'Buy' | 'Rent' | 'Tours';

const Hero: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SearchTab>('Buy');

  const getPlaceholderText = () => {
    switch (activeTab) {
      case 'Buy':
        return 'Enter location to buy property...';
      case 'Rent':
        return 'Enter location to rent property...';
      case 'Tours':
        return 'Enter a destination or safari name...';
      default:
        return 'Search...';
    }
  };

  return (
    <div className="relative h-[60vh] min-h-[400px] bg-cover bg-center" style={{ backgroundImage: "url('https://images.pexels.com/photos/3999943/pexels-photo-3999943.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')" }}>
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      <div className="relative container mx-auto px-6 h-full flex flex-col justify-center items-center text-center text-white">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">Your Gateway to Kenyan Property & Adventure</h1>
        <p className="text-lg md:text-xl mb-8 max-w-3xl">Discover exceptional properties and unforgettable safari experiences across the heart of Africa.</p>

        <div className="w-full max-w-3xl bg-white/20 backdrop-blur-sm p-4 rounded-lg">
          <div className="flex border-b border-gray-400 mb-4">
            {(['Buy', 'Rent', 'Tours'] as SearchTab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-2 px-6 font-semibold rounded-t-lg transition-all duration-300 ${
                  activeTab === tab ? 'bg-white text-gray-800' : 'text-white hover:bg-white/20'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <form className="flex flex-col md:flex-row items-center gap-2">
            <input
              type="text"
              placeholder={getPlaceholderText()}
              className="w-full px-4 py-3 rounded-md text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-orange border border-transparent focus:border-brand-orange"
            />
            <button
              type="submit"
              className="w-full md:w-auto bg-brand-orange text-white font-bold py-3 px-8 rounded-md hover:bg-brand-orange/90 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg"
            >
              <SearchIcon />
              <span>Search</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Hero;