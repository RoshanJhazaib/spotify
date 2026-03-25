// App.js - Fixed Import Paths
import React, { useContext } from "react";
import Sidebar from "./componets/Sidebar";
import Player from "./componets/Player";
import Display from "./componets/Display";
import { PlayContext } from "./context/PlayContext";

function App() {
  const { audioRef, track } = useContext(PlayContext);

  return (
    <div className="h-screen bg-black flex flex-col overflow-hidden">
      {/* Main Content Area - Sidebar + Display */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        <Sidebar />
        <Display />
      </div>
      
      {/* Player - Fixed at bottom */}
      <Player />
      
      {/* Hidden Audio Element */}
      <audio 
        preload="auto" 
        src={track?.file || ""} 
        ref={audioRef}
        className="hidden"
      />
    </div>
  );
}

export default App;