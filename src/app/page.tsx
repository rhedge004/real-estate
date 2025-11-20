import React from "react";
import {
  Menu,
  Star,
  MapPin,
} from "lucide-react";
import { MOCK_LISTINGS, MOCK_SHOWCASE } from "@/data/mock";
import Header from "@/components/Header";
import SearchFilterBar from "@/components/SearchFilterBar";
import ListingCard from "@/components/ListingCard";
import SidebarShowcase from "@/components/SidebarShowcase";

const ResultListings: React.FC = () => (
  <div className="lg:col-span-8 space-y-6">
    <div className="pb-4 border-b lg:flex gap-2 justify-between border-gray-200">
      <div>
        <h1 className="text-xl font-bold text-gray-800">
          Real Estate & Property for sale in Cammeray, NSW 2062
        </h1>
        <div className="text-sm text-gray-600 mt-1">
          Showing 1–25 of 795 properties
        </div>
      </div>
      <div>
        <button className="flex items-center px-3 py-1.5 bg-white border border-black rounded-lg text-gray-700 hover:bg-gray-50 transition shadow-sm">
          <Star className="w-4 h-4 mr-2" /> Save search
        </button>
      </div>
    </div>

    <div className="flex flex-wrap justify-between items-center text-sm">
      <div className="flex space-x-4 text-gray-600">
        <a
          href="#"
          className="flex items-center text-red-500 font-semibold border-b-2 border-red-500 pb-1"
        >
          <Menu className="w-4 h-4 mr-1" /> List
        </a>
        <a href="#" className="flex items-center hover:text-red-500">
          <MapPin className="w-4 h-4 mr-1" /> Map
        </a>
        <a href="#" className="flex items-center hover:text-red-500">
          Inspections
        </a>
        <a href="#" className="flex items-center hover:text-red-500">
          Auctions
        </a>
      </div>

      <div className="flex items-center space-x-2 mt-4 sm:mt-0">
        <div className="flex items-center space-x-1">
          <label htmlFor="sort" className="text-gray-600">
            Sort
          </label>
          <select
            id="sort"
            className="border border-gray-300 rounded-lg p-1.5 text-gray-700 focus:ring-red-500 focus:border-red-500"
          >
            <option>Featured</option>
            <option>Newest</option>
            <option>Price (High to Low)</option>
          </select>
        </div>
      </div>
    </div>

    {MOCK_LISTINGS.map((listing) => (
      <ListingCard key={listing.id} listing={listing} />
    ))}

    <div className="text-center py-8 text-gray-500 border-t border-gray-200 mt-8">
      ... More 770 properties to load ...
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Header />
      <SearchFilterBar />

      <main className="max-w-full mx-auto px-4 sm:px-6 lg:px-65 py-6 bg-gray-100 border-t-2 border-gray-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <ResultListings />

          <SidebarShowcase item={MOCK_SHOWCASE} />
        </div>
      </main>
    </div>
  );
};

export default App;
