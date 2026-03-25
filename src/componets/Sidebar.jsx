// Sidebar.jsx - Fully Responsive
import React from "react";
import { assets } from "../assets/assets";

export default function Sidebar() {
  return (
    <>
      
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-black border-t border-gray-800 z-50 px-4 py-2 flex justify-around items-center">
        <div className="flex flex-col items-center gap-1 cursor-pointer">
          <img className="w-5" src={assets.home_icon} alt="" />
          <p className="text-xs">Home</p>
        </div>
        <div className="flex flex-col items-center gap-1 cursor-pointer">
          <img className="w-5" src={assets.search_icon} alt="" />
          <p className="text-xs">Search</p>
        </div>
        <div className="flex flex-col items-center gap-1 cursor-pointer">
          <img className="w-5" src={assets.stack_icon} alt="" />
          <p className="text-xs">Library</p>
        </div>
      </div>

      {/* Desktop Sidebar - Hidden on mobile */}
      <div className="hidden lg:flex h-full w-[280px] xl:w-[20%] p-3 gap-2 flex-col text-white">
        <div className="h-auto rounded justify-around flex-col bg-[#121212] flex py-4">
          <div className="flex items-center gap-3 pl-4 py-2 hover:bg-white/10 rounded-md transition cursor-pointer">
            <img className="w-6 cursor-pointer" src={assets.home_icon} alt="" />
            <p className="font-bold text-sm md:text-base">Home</p>
          </div>
          <div className="flex items-center gap-3 pl-4 py-2 hover:bg-white/10 rounded-md transition cursor-pointer">
            <img className="w-6 cursor-pointer" src={assets.search_icon} alt="" />
            <p className="font-bold text-sm md:text-base">Search</p>
          </div>
        </div>

        <div className="flex-1 bg-[#121212] rounded flex flex-col overflow-hidden">
          <div className="flex justify-between items-center p-3 flex-shrink-0">
            <div className="flex items-center gap-2">
              <img src={assets.stack_icon} alt="" className="w-5 cursor-pointer" />
              <p className="font-bold text-sm md:text-base">Your Library</p>
            </div>
            <div className="flex items-center gap-2">
              <img className="w-5 cursor-pointer hover:opacity-80" src={assets.plus_icon} alt="" />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto space-y-3 px-2 pb-4">
            <div className="bg-[#181818] hover:bg-[#282828] transition duration-300 p-4 m-1 flex flex-col items-start rounded-lg cursor-pointer">
              <h1 className="text-white text-base md:text-lg font-bold mb-2 line-clamp-1">
                Top Hits Pakistan
              </h1>
              <p className="text-gray-400 text-xs md:text-sm leading-5 mb-4 line-clamp-2">
                The hottest tracks trending across Pakistan right now. Updated daily.
              </p>
              <button className="bg-green-500 hover:bg-green-400 text-black text-xs md:text-sm px-4 md:px-5 py-1.5 md:py-2 rounded-full font-semibold transition duration-300 cursor-pointer">
                Play Now
              </button>
            </div>

            <div className="bg-[#181818] hover:bg-[#282828] transition duration-300 p-4 m-1 flex flex-col items-start rounded-lg cursor-pointer">
              <h1 className="text-white text-base md:text-lg font-bold mb-2 line-clamp-1">
                Chill & Relax
              </h1>
              <p className="text-gray-400 text-xs md:text-sm leading-5 mb-4 line-clamp-2">
                Slow vibes and relaxing beats to help you unwind anytime.
              </p>
              <button className="bg-green-500 cursor-pointer hover:bg-green-400 text-black text-xs md:text-sm px-4 md:px-5 py-1.5 md:py-2 rounded-full font-semibold transition duration-300">
                Play Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}