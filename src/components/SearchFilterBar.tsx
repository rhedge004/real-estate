import { Search, Sliders, ChevronDown, ChevronRight, Map } from "lucide-react";

const SearchFilterBar: React.FC = () => (
  <>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2 ">
      <div className="text-sm text-gray-500 mb-4 flex">
        <a href="#" className="hover:underline pr-2">
          Buy
        </a>
        <ChevronRight className="w-4 h-4 mt-[2px] mr-1" />
        <a href="#" className="hover:underline pr-2">
          NSW
        </a>
        <ChevronRight className="w-4 h-4 mt-[2px] mr-1" />
        <a href="#" className="hover:underline pr-2">
          Cammeray
        </a>
      </div>
    </div>
    <div className="w-full lg:px-58 flex flex-col lg:flex-row lg:items-center justify-between space-y-3 lg:space-y-0 lg:space-x-4 border-t-2 pt-2 pb-3">
      <div className="flex items-center bg-white rounded-lg p-2 flex-grow max-w-xl">
        <Search className="w-5 h-5 text-gray-400 mr-2" />
        <input
          type="text"
          placeholder="Cameray, NSW 2062"
          className="flex-grow focus:outline-none text-gray-500"
          defaultValue="Cameray, NSW 2062"
        />
      </div>

      <div className="flex flex-wrap gap-2 text-sm">
        {["Property type", "Price", "Bed", "Filters"].map((label) => (
          <button
            key={label}
            className={`flex items-center px-4 py-2 rounded-full border transition duration-150 ease-in-out 
                shadow-sm bg-white text-gray-700 border-gray-300 hover:bg-gray-50`}
          >
            {label === "Filters" ? <Sliders className="w-4 h-4 mr-1" /> : null}
            {label}
            {label !== "Filters" && <ChevronDown className="w-4 h-4 ml-1" />}
          </button>
        ))}

        <button className="flex items-center px-4 py-2 rounded-full bg-white text-gray-700 hover:bg-gray-50 transition duration-150 ease-in-out">
          <Map className="w-4 h-4 mr-1" />
          Map
        </button>
      </div>
    </div>
  </>
);

export default SearchFilterBar;
