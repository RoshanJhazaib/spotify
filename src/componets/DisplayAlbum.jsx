// DisplayAlbum.jsx - Responsive Album View
import React from "react";
import Navbar from "./Navbar";
import { useParams } from "react-router-dom";
import { useContext } from "react";
import { albumsData, assets, songsData } from "../assets/assets";
import { PlayContext } from "../context/PlayContext";

export default function DisplayAlbum() {
  const { id } = useParams();
  const albumData = albumsData[id];
  const { playMusic } = useContext(PlayContext);

  if (!albumData) {
    return (
      <div>
        <Navbar />
        <div className="text-center py-10">Album not found</div>
      </div>
    );
  }

  return (
    <div className="pb-24 lg:pb-0">
      <Navbar />
      
      {/* Album Header - Responsive Flex Column on Mobile */}
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-4 sm:mt-6 md:mt-10">
        <img 
          className="w-32 sm:w-40 md:w-48 rounded-lg shadow-xl mx-auto sm:mx-0" 
          src={albumData.image} 
          alt={albumData.name} 
        />
        <div className="flex flex-col text-center sm:text-left">
          <p className="text-xs sm:text-sm text-gray-400">Playlist</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl mb-2 sm:mb-3 mt-1 font-bold break-words">
            {albumData.name}
          </h2>
          <p className="text-gray-300 text-sm sm:text-base">{albumData.desc}</p>
          <div className="flex items-center justify-center sm:justify-start gap-1 mt-3 flex-wrap">
            <img className="w-4 sm:w-5 inline-block" src={assets.spotify_logo} alt="" />
            <b className="text-xs sm:text-sm">Spotify</b>
            <span className="text-gray-400">•</span>
            <span className="text-xs sm:text-sm">1,457,340 Likes</span>
            <span className="text-gray-400">•</span>
            <span className="text-xs sm:text-sm">50 Songs</span>
          </div>
        </div>
      </div>
      
      {/* Song List Header - Responsive Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mt-8 sm:mt-12 md:mt-14 px-2 text-gray-400 text-xs sm:text-sm">
        <p><b className="mr-2 sm:mr-4">#</b>Title</p>
        <p className="hidden sm:block">Album</p>
        <p className="text-center sm:text-left">Date Added</p>
        <div className="flex justify-end">
          <img className="w-3 sm:w-4" src={assets.clock_icon} alt="" />
        </div>
      </div>
      <hr className="mt-1 mb-2 border-gray-700" />
      
      {/* Song List - Responsive Rows */}
      <div className="space-y-1">
        {songsData.map((item, index) => (
          <div
            onClick={() => playMusic(item.id)}
            key={index}
            className="grid grid-cols-3 sm:grid-cols-4 items-center gap-2 p-2 sm:p-3 hover:bg-white/10 rounded-md cursor-pointer transition group"
          >
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <b className="text-gray-400 text-xs sm:text-sm w-5 sm:w-6">{index + 1}</b>
              <img className="w-8 h-8 sm:w-10 sm:h-10 rounded object-cover" src={item.image} alt="" />
              <span className="text-white text-sm sm:text-base truncate">{item.name}</span>
            </div>
            <p className="text-gray-400 text-xs sm:text-sm truncate hidden sm:block">{albumData.name}</p>
            <p className="text-gray-400 text-xs sm:text-sm text-center sm:text-left">15 Days</p>
            <p className="text-gray-400 text-xs sm:text-sm text-right">{item.duration || "3:45"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}