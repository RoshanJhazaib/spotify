// PlayContext.jsx - Fixed Version
import React, { useEffect, useRef, useState } from "react";
import { createContext } from "react";
import { songsData } from "../assets/assets";

export const PlayContext = createContext();

function PlayContextProvider(props) {
  const audioRef = useRef();
  const seekBg = useRef();
  const seekBar = useRef();

  const [playStatus, setPlayStatus] = useState(false);
  const [track, setTrack] = useState(songsData[0]);
  const [time, setTime] = useState({
    currentTime: {
      second: "00",
      minute: "0",
    },
    totalTime: {
      second: "00",
      minute: "0",
    },
  });

  // Format time function to always show two digits for seconds
  const formatTime = (seconds) => {
    return seconds < 10 ? `0${seconds}` : seconds;
  };

  // Update time when audio plays
  useEffect(() => {
    const audio = audioRef.current;
    
    if (!audio) return;

    const updateTime = () => {
      if (audio.duration && !isNaN(audio.duration)) {
        const currentMinutes = Math.floor(audio.currentTime / 60);
        const currentSeconds = Math.floor(audio.currentTime % 60);
        const totalMinutes = Math.floor(audio.duration / 60);
        const totalSeconds = Math.floor(audio.duration % 60);

        setTime({
          currentTime: {
            minute: currentMinutes,
            second: formatTime(currentSeconds),
          },
          totalTime: {
            minute: totalMinutes,
            second: formatTime(totalSeconds),
          },
        });

        // Update seek bar width
        if (seekBar.current) {
          const progress = (audio.currentTime / audio.duration) * 100;
          seekBar.current.style.width = `${progress}%`;
        }
      }
    };

    const handleEnded = () => {
      setPlayStatus(false);
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('ended', handleEnded);

    // Initial update
    updateTime();

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [track]); // Re-run when track changes

  // Load new track when it changes
  useEffect(() => {
    const audio = audioRef.current;
    if (audio && track?.file) {
      audio.src = track.file;
      audio.load();
      
      // Auto-play if playStatus is true
      if (playStatus) {
        const playPromise = audio.play();
        if (playPromise !== undefined) {
          playPromise.catch(error => {
            console.log("Auto-play failed:", error);
            setPlayStatus(false);
          });
        }
      }
    }
  }, [track]);

  async function playMusic(id) {
    const selectedTrack = songsData[id];
    setTrack(selectedTrack);
    setPlayStatus(true);
    
    // Play will be handled by the useEffect above
  }

  function play() {
    if (audioRef.current) {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setPlayStatus(true);
          })
          .catch(error => {
            console.log("Play failed:", error);
            setPlayStatus(false);
          });
      }
    }
  }

  function pause() {
    if (audioRef.current) {
      audioRef.current.pause();
      setPlayStatus(false);
    }
  }

  async function prevPlay() {
    if (track && track.id > 0) {
      const prevTrack = songsData[track.id - 1];
      setTrack(prevTrack);
      setPlayStatus(true);
    }
  }

  function seekSong(e) {
    if (audioRef.current && seekBg.current) {
      const rect = seekBg.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const percentage = x / rect.width;
      audioRef.current.currentTime = percentage * audioRef.current.duration;
    }
  }

  async function nextPlay() {
    if (track && track.id < songsData.length - 1) {
      const nextTrack = songsData[track.id + 1];
      setTrack(nextTrack);
      setPlayStatus(true);
    }
  }

  const contextValue = {
    audioRef,
    playStatus,
    setPlayStatus,
    track,
    setTrack,
    time,
    setTime,
    play,
    pause,
    seekBar,
    seekBg,
    playMusic,
    prevPlay,
    nextPlay,
    seekSong,
  };

  return (
    <PlayContext.Provider value={contextValue}>
      {props.children}
    </PlayContext.Provider>
  );
}

export default PlayContextProvider;