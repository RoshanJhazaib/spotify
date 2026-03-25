// Player.jsx - Updated for Mobile
import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { PlayContext } from "../context/PlayContext";

export default function Player() {
  const {
    track,
    play,
    pause,
    playStatus,
    seekBar,
    seekBg,
    time,
    nextPlay,
    prevPlay,
    seekSong,
  } = useContext(PlayContext);

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black border-t border-gray-800 px-2 sm:px-4 py-2 z-50">
      <div className="flex items-center justify-between gap-2 max-w-screen-2xl mx-auto">
        
        {/* Track Info - Left */}
        <div className="flex items-center gap-2 min-w-[100px]">
          <img
            className="w-8 sm:w-10 md:w-12 rounded cursor-pointer"
            src={track?.image || "https://via.placeholder.com/48"}
            alt="track"
          />
          <div className="text-white hidden xs:flex flex-col">
            <p className="font-bold text-xs sm:text-sm line-clamp-1">
              {track?.name || "No Track"}
            </p>
            <p className="text-gray-400 text-xs line-clamp-1">
              {track?.desc?.slice(0, 15) || "Select a song"}
            </p>
          </div>
        </div>

        {/* Playback Controls - Center */}
        <div className="flex flex-col items-center gap-1 flex-1 max-w-[300px] sm:max-w-[400px]">
          <div className="flex gap-3 sm:gap-4 md:gap-5 items-center">
            <img
              src={assets.shuffle_icon}
              className="w-4 sm:w-5 cursor-pointer hover:opacity-80"
              alt="shuffle"
            />
            <img
              onClick={() => prevPlay()}
              src={assets.prev_icon}
              className="w-4 sm:w-5 cursor-pointer hover:opacity-80"
              alt="previous"
            />
            
            
            <div
              onClick={() => {
                if (playStatus) {
                  pause();
                } else {
                  play();
                }
              }}
              className=" rounded-full w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center cursor-pointer hover:scale-105 transition transform active:scale-95 shadow-lg"
            >
              {playStatus ? (
                <img
                  src={assets.pause_icon}
                  className="w-4 sm:w-5"
                  alt="pause"
                />
              ) : (
                <img
                  src={assets.play_icon}
                  className="w-4 sm:w-5 ml-0.5"
                  alt="play"
                />
              )}
            </div>
            
            <img
              onClick={() => nextPlay()}
              src={assets.next_icon}
              className="w-4 sm:w-5 cursor-pointer hover:opacity-80"
              alt="next"
            />
            <img
              src={assets.loop_icon}
              className="w-4 sm:w-5 cursor-pointer hover:opacity-80 hidden sm:block"
              alt="loop"
            />
          </div>
          
          {/* Seek Bar */}
          <div className="flex gap-2 items-center w-full">
            <p className="text-white text-[10px] sm:text-xs min-w-[32px] text-right">
              {time?.currentTime?.minute || "0"}:{time?.currentTime?.second || "00"}
            </p>
            <div
              ref={seekBg}
              onClick={(e) => seekSong(e)}
              className="flex-1 bg-gray-600 rounded-full h-1 cursor-pointer hover:h-1.5 transition-all relative"
            >
              <div 
                ref={seekBar} 
                className="h-full bg-green-500 rounded-full absolute left-0 top-0"
                style={{ width: '0%' }}
              ></div>
            </div>
            <p className="text-white text-[10px] sm:text-xs min-w-[32px]">
              {time?.totalTime?.minute || "0"}:{time?.totalTime?.second || "00"}
            </p>
          </div>
        </div>

        {/* Volume Controls - Hidden on mobile */}
        <div className="hidden md:flex items-center gap-2 min-w-[100px] justify-end">
          <img className="w-4 cursor-pointer" src={assets.plays_icon} alt="" />
          <img className="w-4 cursor-pointer" src={assets.mic_icon} alt="" />
          <img className="w-4 cursor-pointer" src={assets.queue_icon} alt="" />
          <div className="bg-slate-50 h-1 w-16 rounded-full"></div>
          <img className="w-4 cursor-pointer" src={assets.volume_icon} alt="" />
        </div>
      </div>
    </div>
  );
}