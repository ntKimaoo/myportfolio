"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

const playlist = [
  {
    title: "Lofi Chill",
    artist: "A Girl next to the window",
    url: "musics/music1.mp3",
    cover:
      "https://cdn2.fptshop.com.vn/unsafe/Uploads/images/tin-tuc/176188/Originals/anh%20anime%20chill%20lofi%20(3).jpg",
  },
  {
    title: "Mixi Chill",
    artist: "Ambient Mix",
    url: "musics/music2.mp3",
    cover: "",
  },
  {
    title: "Địa đàng",
    artist: "Viet Mix",
    url: "musics/music3.mp3",
    cover:
      "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=200&h=200&fit=crop",
  },
];

const MusicPlayer = () => {
  const { isLoaded } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentSong = playlist[currentSongIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current
          .play()
          .catch((e) => console.log("Audio play failed:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const playNext = () => {
    setCurrentSongIndex((prev) => (prev + 1) % playlist.length);
    setIsPlaying(true);
  };

  const playPrev = () => {
    setCurrentSongIndex(
      (prev) => (prev - 1 + playlist.length) % playlist.length,
    );
    setIsPlaying(true);
  };

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current
        .play()
        .catch((e) => console.log("Audio auto-play failed:", e));
    }
  }, [currentSongIndex]);

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-[100] hidden lg:flex flex-col items-center">
      <audio
        ref={audioRef}
        src={currentSong.url}
        onEnded={playNext}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />

      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={isLoaded ? { x: 0, opacity: 1 } : { x: 100, opacity: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 1.2 }}
        className="flex flex-col items-center space-y-4"
      >
        <div className="w-px h-20 bg-gradient-to-b from-transparent to-border-subtle mb-2"></div>

        {/* Player Controls */}
        <div className="glass-card p-3 rounded-full flex flex-col items-center space-y-4 shadow-2xl relative group">
          {/* Visualizer bars */}
          <div className="flex items-end space-x-0.5 h-6 mb-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <motion.div
                key={i}
                animate={
                  isPlaying ? { height: [4, 16, 4, 12, 4] } : { height: 4 }
                }
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
                className="w-1 bg-primary rounded-full"
              />
            ))}
          </div>

          <button
            onClick={togglePlay}
            className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
          >
            <i
              className={`fas ${isPlaying ? "fa-pause" : "fa-play"} text-lg`}
            ></i>
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-text-muted hover:text-text-main transition-colors"
            title="Playlist"
          >
            <i className="fas fa-list-ul"></i>
          </button>

          {/* Volume Slider on hover */}
          <div className="absolute -left-12 top-1/2 -translate-y-1/2 h-24 bg-surface border border-border-subtle rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center">
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-16 h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer -rotate-90 origin-center"
            />
          </div>
        </div>

        <div className="w-px h-20 bg-gradient-to-t from-transparent to-border-subtle mt-2"></div>
      </motion.div>

      {/* Playlist Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.95 }}
            className="absolute right-20 top-0 glass-card p-4 rounded-2xl min-w-[240px] shadow-2xl border border-border-subtle"
          >
            <div className="flex items-center justify-between mb-4 border-b border-border-subtle pb-2">
              <span className="text-xs font-bold uppercase tracking-widest text-text-muted">
                Now Playing
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="text-text-muted hover:text-text-main"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>

            <div className="flex items-center space-x-3 mb-6 p-2 bg-white/5 rounded-xl">
              <img
                src={currentSong.cover}
                alt={currentSong.title}
                className="w-12 h-12 rounded-lg object-cover"
              />
              <div className="overflow-hidden">
                <h4 className="text-sm font-bold text-text-main truncate">
                  {currentSong.title}
                </h4>
                <p className="text-xs text-text-muted truncate">
                  {currentSong.artist}
                </p>
              </div>
            </div>

            <div className="space-y-2 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar">
              {playlist.map((song, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentSongIndex(index);
                    setIsPlaying(true);
                  }}
                  className={`w-full flex items-center space-x-3 p-2 rounded-xl transition-all ${
                    currentSongIndex === index
                      ? "bg-primary/20 text-primary"
                      : "hover:bg-white/5 text-text-muted"
                  }`}
                >
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-black/20 text-xs">
                    {index + 1}
                  </div>
                  <div className="text-left overflow-hidden">
                    <h5 className="text-xs font-bold truncate">{song.title}</h5>
                    <p className="text-[10px] opacity-60 truncate">
                      {song.artist}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            <div className="flex items-center justify-center space-x-6 mt-6 pt-4 border-t border-border-subtle">
              <button
                onClick={playPrev}
                className="text-text-muted hover:text-text-main transition-colors text-sm"
              >
                <i className="fas fa-step-backward"></i>
              </button>
              <button
                onClick={togglePlay}
                className="text-text-main hover:scale-110 transition-transform"
              >
                <i
                  className={`fas ${isPlaying ? "fa-pause" : "fa-play"} text-xl`}
                ></i>
              </button>
              <button
                onClick={playNext}
                className="text-text-muted hover:text-text-main transition-colors text-sm"
              >
                <i className="fas fa-step-forward"></i>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MusicPlayer;
