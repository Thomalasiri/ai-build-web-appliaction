import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SONGS } from '../constants';

export default function MusicPlayer() {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [progress, setProgress] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentSong = SONGS[currentSongIndex];

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  const nextSong = () => {
    setCurrentSongIndex((prev) => (prev + 1) % SONGS.length);
    setIsPlaying(true);
  };

  const prevSong = () => {
    setCurrentSongIndex((prev) => (prev - 1 + SONGS.length) % SONGS.length);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(() => setIsPlaying(false));
    }
  }, [currentSongIndex, isPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleEnded = () => {
    nextSong();
  };

  return (
    <div className="w-full max-w-sm bg-black border-2 border-[#ff00ff] p-6 shadow-[10px_10px_0_#00ffff] relative overflow-hidden">
      {/* Glitch Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-10 bg-[url('https://media.giphy.com/media/oEI9uWU9zO56E/giphy.gif')] mix-blend-screen" />

      <div className="relative z-10">
        <div className="flex items-center gap-4 mb-6">
          <div className="relative w-16 h-16 border-2 border-[#00ffff] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentSong.id}
                src={currentSong.coverUrl}
                alt={currentSong.title}
                className="w-full h-full object-cover grayscale brightness-150 contrast-200"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="text-white font-black truncate text-xl tracking-tighter italic glitch uppercase" data-text={currentSong.title}>{currentSong.title}</h3>
            <p className="text-[#00ffff] text-[10px] font-mono uppercase tracking-[0.3em]">ORIGIN: {currentSong.artist}</p>
          </div>
        </div>

        {/* Status Line */}
        <div className="flex justify-between text-[9px] font-mono text-[#ff00ff] mb-2 tracking-widest">
           <span>SIGNAL_STRENGTH: 98%</span>
           <span>BITRATE: 44.1KHZ</span>
        </div>

        {/* Progress Bar */}
        <div className="relative h-2 bg-gray-900 border border-[#00ffff]/30 mb-6 overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-[#00ffff] shadow-[0_0_10px_#00ffff]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button 
              onClick={prevSong}
              className="p-2 border border-[#00ffff] text-[#00ffff] hover:bg-[#00ffff] hover:text-black transition-all"
            >
              <SkipBack className="w-4 h-4" />
            </button>
            <button 
              onClick={togglePlay}
              className="px-6 py-2 border-2 border-[#ff00ff] bg-black text-[#ff00ff] font-black uppercase hover:bg-[#ff00ff] hover:text-white transition-all shadow-[4px_4px_0_#00ffff]"
            >
              {isPlaying ? 'DEACTIVATE' : 'ACTIVATE'}
            </button>
            <button 
              onClick={nextSong}
              className="p-2 border border-[#00ffff] text-[#00ffff] hover:bg-[#00ffff] hover:text-black transition-all"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-col items-end gap-1">
            <span className="text-[8px] text-gray-500 font-mono tracking-tighter">GAIN_CONTROL</span>
            <input 
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-16 h-1 bg-gray-800 appearance-none cursor-pointer accent-[#ff00ff]"
            />
          </div>
        </div>
      </div>

      <audio 
        ref={audioRef}
        src={currentSong.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
    </div>
  );
}
