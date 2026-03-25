// Navbar.jsx - Fully Responsive
import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <div className="w-full">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 sm:gap-3">
          <img
            onClick={() => navigate(-1)}
            src={assets.arrow_left}
            alt="back"
            className="w-8 h-8 sm:w-9 sm:h-9 p-2 rounded-full cursor-pointer bg-white/10 hover:bg-white/20 transition"
          />
          <img
            src={assets.arrow_right}
            onClick={() => navigate(1)}
            alt="forward"
            className="w-8 h-8 sm:w-9 sm:h-9 p-2 rounded-full cursor-pointer bg-white/10 hover:bg-white/20 transition"
          />
        </div>
        
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          <button className="bg-green-500 hover:bg-green-400 cursor-pointer font-bold text-black rounded-full text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2 transition whitespace-nowrap">
            Explore Premium
          </button>
          <button className="bg-white hover:bg-gray-200 cursor-pointer font-bold text-black rounded-full text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2 transition whitespace-nowrap">
            Install App
          </button>
          <div className="bg-purple-500 hover:bg-purple-600 cursor-pointer font-bold text-black rounded-full w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center text-sm sm:text-base transition">
            R
          </div>
        </div>
      </div>
      
      {/* Category Pills - Horizontal scroll on mobile */}
      <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-2 scrollbar-hide">
        <button className="text-black bg-white rounded-full px-4 sm:px-5 py-1.5 sm:py-2 text-sm font-medium whitespace-nowrap hover:bg-gray-200 transition">
          All
        </button>
        <button className="text-white bg-black rounded-full px-4 sm:px-5 py-1.5 sm:py-2 text-sm font-medium whitespace-nowrap hover:bg-gray-800 transition">
          Music
        </button>
        <button className="text-white bg-black rounded-full px-4 sm:px-5 py-1.5 sm:py-2 text-sm font-medium whitespace-nowrap hover:bg-gray-800 transition">
          Podcasts
        </button>
        <button className="text-white bg-black rounded-full px-4 sm:px-5 py-1.5 sm:py-2 text-sm font-medium whitespace-nowrap hover:bg-gray-800 transition">
          Charts
        </button>
        <button className="text-white bg-black rounded-full px-4 sm:px-5 py-1.5 sm:py-2 text-sm font-medium whitespace-nowrap hover:bg-gray-800 transition">
          New Releases
        </button>
      </div>
    </div>
  );
}