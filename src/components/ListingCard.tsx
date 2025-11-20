"use client";
import { Listing } from "@/types/types";
import { basePath } from "@/utils/utils";
import {
  ChevronLeft,
  ChevronRight,
  Bed,
  Bath,
  Car,
  Star,
  Square,
  Wrench,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const ListingCard: React.FC<{ listing: Listing }> = ({ listing }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const prevImage = () =>
    setCurrentImageIndex((prev) =>
      prev > 0 ? prev - 1 : listing.images.length - 1
    );
  const nextImage = () =>
    setCurrentImageIndex((prev) =>
      prev < listing.images.length - 1 ? prev + 1 : 0
    );

  return (
    <div className="relative bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl">
      <div className="flex justify-between items-center p-3 text-xs font-semibold bg-yellow-300">
        <div className="flex">
          <Square className="w-6 h-6" fill="currentColor" />
          <span className="text-blue-700 italic font-bold text-lg">
            {listing.agent.agency}
          </span>
        </div>
        <div className="absolute top-3 right-3 flex items-center space-x-2 pr-3 py-1 pl-1 z-10">
          <span className="text-black text-sm font-semibold whitespace-nowrap mb-7">
            {listing.agent.name}
          </span>
          <div className="relative flex-shrink-0">
            <Image
              src={ basePath + listing.agent.avatar}
              alt={listing.agent.name}
              width={70}
              height={50}
              className="rounded-full border-1 border-white shadow-md"
            />
          </div>
        </div>
      </div>

      <div className="relative h-164 overflow-hidden">
        <Image
          src={basePath + listing.images[currentImageIndex]}
          alt={`Property view ${currentImageIndex + 1}`}
          fill
          style={{ objectFit: "cover" }}
          className="transition-opacity duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 70vw, 500px"
        />
        <button
          onClick={prevImage}
          className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 p-2 rounded-full text-white hover:bg-opacity-75 transition"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={nextImage}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 p-2 rounded-full text-white hover:bg-opacity-75 transition"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
        <div className="absolute bottom-2 right-2 text-white bg-black bg-opacity-60 text-xs px-2 py-1 rounded-full">
          {currentImageIndex + 1} / {listing.images.length}
        </div>
      </div>

      <div className="p-4">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-xl font-bold text-gray-900 mb-1">
              {listing.price}
            </p>
            <h2 className="text-md font-semibold text-gray-700">
              {listing.address}, {listing.suburb}
            </h2>
          </div>
          <button className="text-gray-400 hover:text-red-500 transition ml-2 p-1">
            <Star className="w-6 h-6" />
          </button>
        </div>

        <div className="flex items-center space-x-4 mt-3 py-2 border-y border-gray-100 text-gray-700">
          <div className="flex items-center text-sm">
            <Bed className="w-4 h-4 mr-1.5 text-gray-500" />
            <span className="font-semibold">{listing.bedrooms}</span>
          </div>
          <div className="flex items-center text-sm">
            <Bath className="w-4 h-4 mr-1.5 text-gray-500" />
            <span className="font-semibold">{listing.bathrooms}</span>
          </div>
          <div className="flex items-center text-sm">
            <Car className="w-4 h-4 mr-1.5 text-gray-500" />
            <span className="font-semibold">{listing.carSpaces}</span>
          </div>
          <span className="text-sm font-medium text-gray-500">
            · {listing.type}
          </span>
        </div>

        <div className="mt-3 text-sm flex gap-5 space-y-1">
          <p className="text-gray-600 flex items-center">
            <span className="font-medium">Inspection Sat 22 Nov 10:00 am</span>
          </p>
          <p className="text-gray-600 flex items-center">
            <Wrench className="w-4 h-4 mr-2 text-red-500 flex-shrink-0" />
            <span className="font-medium">Auction Thu 4 Dec 5:00 pm</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ListingCard;
