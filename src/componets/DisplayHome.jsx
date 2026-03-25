// DisplayHome.jsx - Fixed Horizontal Scroll
import React from "react";
import Navbar from "./Navbar";
import { albumsData, songsData } from "../assets/assets";
import Albums from "./Albums";
import DisplaySong from "./DisplaySong";

export default function DisplayHome() {
  return (
    <div className="pb-24 lg:pb-0">
      <Navbar />
      
      {/* Featured Charts Section */}
      <div className="mb-8">
        <h1 className="my-4 font-bold text-2xl">Featured Charts</h1>
        <div className="flex overflow-x-auto gap-4 scrollbar-hide">
          {albumsData.map((item, index) => (
            <Albums
              key={index}
              name={item.name}
              desc={item.desc}
              image={item.image}
              id={item.id}
            />
          ))}
        </div>
      </div>
      
      {/* Today's Biggest Hits Section */}
      <div className="mb-8">
        <h1 className="my-4 font-bold text-2xl">Today's Biggest Hits</h1>
        <div className="flex overflow-x-auto gap-4 pb-4 scrollbar-hide">
          {songsData.map((item, index) => (
            <DisplaySong
              key={index}
              name={item.name}
              desc={item.desc}
              image={item.image}
              id={item.id}
            />
          ))}
        </div>
      </div>
    </div>
  );
}