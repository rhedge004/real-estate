"use client";
import { ShowcaseItem } from "@/types/types";
import Image from "next/image";
import { Bed, Bath, Car, ChevronRight } from "lucide-react";
import { basePath } from "@/utils/utils";

const SidebarShowcase: React.FC<{ item: ShowcaseItem }> = ({ item }) => (
  <div className="lg:col-span-4 space-y-6">
    <div className="bg-white p-2 m-4 rounded-xl cursor-pointer hover:bg-gray-100 transition shadow-md flex j">
      <div className="flex">
        <Image
          src={basePath + "/binoculars.png"}
          alt={`Binoculars`}
          width={50}
          height={50}
          style={{ objectFit: "cover" }}
          className="rounded-full border-2 border-white"
        />
        <h3 className="text-sm font-semibold text-gray-800">
          Find out how much it costs to buy in <b>Cammeray</b>
        </h3>
      </div>
      <ChevronRight className="w-7 h-7 mt-3 text-gray-500" />
    </div>
    <div className="p-4">
      <h3 className="text-xs font-semibold uppercase text-gray-500 mb-3">
        Property Showcase
      </h3>
      <div className="bg-white border border-gray-300 rounded-xl overflow-hidden">
        <div className="p-1 flex justify-center items-center bg-black text-white">
          <span className="text-[23px] font-semibold">{item.agent.agency}</span>
        </div>

        <div>
          <div className="relative mb-4">
            <Image
              src={basePath + "/interior1.png"}
              alt="Showcase property"
              width={500}
              height={500}
            />
            <div className="absolute inset-0 flex items-end p-3">
              <div>
                <p className="text-white text-lg font-bold text-shadow-lg leading-tight mb-1">
                  {item.description}
                </p>
                <p className="text-white text-sm text-shadow-lg font-semibold">
                  Inspection {item.inspection}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1 text-sm text-gray-700 mb-4">
            <Image
              src={basePath + "/interior2.png"}
              alt="Small view 1"
              width={200}
              height={70}
            />
            <Image
               src={basePath + "/interior3.png"}
              alt="Small view 2"
              width={200}
              height={70}
            />
          </div>

          <div className="p-4">
            <h4 className="text-lg font-semibold text-gray-800 mb-1">
              {item.address}
            </h4>
            <p className="text-sm text-gray-500 mb-3">{item.suburb} · House</p>

            <div className="flex items-center space-x-4 mb-4 text-gray-700">
              <div className="flex items-center text-sm">
                <Bed className="w-4 h-4 mr-1.5 text-gray-500" />
                <span>{item.bedrooms}</span>
              </div>
              <div className="flex items-center text-sm">
                <Bath className="w-4 h-4 mr-1.5 text-gray-500" />
                <span>{item.bathrooms}</span>
              </div>
              <div className="flex items-center text-sm">
                <Car className="w-4 h-4 mr-1.5 text-gray-500" />
                <span>{item.carSpaces}</span>
              </div>
              <span className="text-sm font-medium text-gray-500">
                | {item.landSize}
              </span>
            </div>

            <button className="w-[45%] bg-white border border-gray-500 text-black font-semibold py-2 rounded-lg hover:bg-gray-200 transition mb-3">
              View Property
            </button>
          </div>
          <div className="relative bg-black flex items-center justify-end text-sm p-2 h-10 border-t border-gray-100">
            <div className="absolute bottom-1 flex items-center space-x-2 pr-3 py-1 pl-1 z-10">
              <span className="text-white text-sm font-semibold whitespace-nowrap mt-11">
                Rowland Elser
              </span>
              <div className="relative flex-shrink-0">
                <Image
                  src={basePath + "/avatar2.png"}
                  alt={"qwe"}
                  width={70}
                  height={50}
                  className="rounded-full border-1 border-white shadow-md"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="bg-white p-4 m-4 rounded-xl cursor-pointer hover:bg-gray-100 transition shadow-md flex justify-between">
      <div>
        <p className="text-black font-medium">
          What&apos;s your property worth?
        </p>
        <p className="text-xs text-gray-500 mt-1 flex items-center font-medium">
          Get a guide to the market.
        </p>
      </div>
      <ChevronRight className="w-7 h-7 mt-3 text-gray-500" />
    </div>
  </div>
);

export default SidebarShowcase;
