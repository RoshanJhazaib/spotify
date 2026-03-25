// DisplaySong.jsx - Fixed Card Display
import React, { useContext } from "react";
import { PlayContext } from "../context/PlayContext";

export default function DisplaySong({ name, desc, image, id }) {
  const { playMusic } = useContext(PlayContext);

  return (
    <div
      className="min-w-[160px] w-[160px] sm:min-w-[180px] sm:w-[180px] flex-shrink-0 p-2 cursor-pointer rounded hover:bg-[#ffffff26] transition-all group"
      onClick={() => playMusic(id)}
    >
      <div className="relative">
        <img 
          className="rounded-lg w-full aspect-square object-cover shadow-lg" 
          src={image} 
          alt={name} 
        />
        <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition">
          <div className="bg-green-500 rounded-full p-2">
            <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      </div>
      <p className="font-semibold mt-2 mb-1 text-sm truncate">{name}</p>
      <p className="text-gray-400 text-xs truncate">{desc}</p>
    </div>
  );
}