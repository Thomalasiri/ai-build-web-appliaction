import React, { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Gamepad2, Headset, Trophy } from 'lucide-react';

export default function App() {
  const [currentScore, setCurrentScore] = useState(0);

  return (
    <div className="min-h-screen bg-black text-[#00ffff] flex flex-col font-mono relative selection:bg-[#ff00ff] selection:text-white">
      {/* CRT Effects */}
      <div className="scanline" />
      <div className="crt-noise" />

      {/* Header / Nav */}
      <header className="w-full max-w-7xl mx-auto px-6 py-10 flex justify-between items-start relative z-10 border-b border-[#00ffff]/20">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3">
             <div className="w-12 h-12 bg-[#ff00ff] flex items-center justify-center shadow-[5px_5px_0_#00ffff]">
                <Gamepad2 className="text-black w-8 h-8" />
             </div>
             <div>
                <h1 className="text-3xl font-black italic tracking-tighter leading-none uppercase glitch" data-text="NEURAL_LINK_v4">NEURAL_LINK_v4</h1>
                <p className="text-[10px] text-[#ff00ff] font-mono tracking-[0.5em] uppercase opacity-70">UPLINK_STATUS: STABLE</p>
             </div>
          </div>
        </div>

        <div className="hidden lg:flex flex-col items-end gap-2 text-[10px] font-mono tracking-widest text-[#00ffff]/40">
           <div>{">> DATE: " + new Date().toISOString()}</div>
           <div>{">> LOCATION: SECTOR_7_OUTPOST"}</div>
           <div>{">> ENCRYPTION: 256-BIT_XOR"}</div>
        </div>
      </header>

      {/* Main Bridge */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-12 flex flex-col xl:flex-row items-center justify-center gap-20 relative z-10">
        
        {/* Machine Logs & Audio Node */}
        <motion.div 
          className="flex flex-col gap-10 w-full max-w-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        >
          <div className="space-y-4">
            <h2 className="text-4xl font-black italic tracking-tighter uppercase leading-none text-[#ff00ff] glitch" data-text="SONIC_RECEPTOR">
              SONIC_RECEPTOR
            </h2>
            <div className="w-full h-1 bg-[#ff00ff] shadow-[0_0_10px_#ff00ff]" />
            <p className="text-[#00ffff]/80 text-xs leading-relaxed uppercase tracking-tighter">
              Awaiting auditory input. Stream initialized from centralized core. 
              Do not disconnect during synchronization.
            </p>
          </div>

          <MusicPlayer />

          <div className="p-6 bg-black border-2 border-[#00ffff]/30 space-y-4 shadow-[inset_0_0_20px_#00ffff10]">
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#ff00ff] animate-ping" />
                <h4 className="text-[10px] font-mono tracking-[0.5em] uppercase text-[#ff00ff]">KERNEL_OUTPUT</h4>
             </div>
             <div className="space-y-2 text-[9px] font-mono leading-tight">
                <div className="text-[#00ffff]/60">{"INIT_SEQUENCE: SUCCESS"}</div>
                <div className="text-[#00ffff]/60">{"MEMORY_ALLOCATION: 0x4F2A1"}</div>
                <div className="text-[#ff00ff]">{"WARNING: HOSTILE_DATA_DETECTED"}</div>
                <div className="text-[#00ffff]/60">{"SCANNING_PERIPHERALS..."}</div>
             </div>
          </div>
        </motion.div>

        {/* Combat / Game Grid */}
        <motion.div 
          className="relative flex flex-col items-center gap-12"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="flex items-center justify-between w-full max-w-md px-6 py-2 bg-[#00ffff]/10 border border-[#00ffff]/30">
             <div className="flex items-center gap-2">
                <Trophy className="w-4 h-4 text-[#ff00ff]" />
                <span className="text-[10px] font-mono tracking-widest text-white uppercase italic">LOADED_SCORE: [{currentScore}]</span>
             </div>
             <div className="text-[10px] font-mono text-[#00ffff]/40">CORE_SYNC_ACTIVE</div>
          </div>

          <div className="relative">
            {/* Machine Brackets */}
            <div className="absolute -top-6 -left-6 w-12 h-12 border-t-4 border-l-4 border-[#ff00ff] shadow-[-5px_-5px_0_#00ffff]" />
            <div className="absolute -top-6 -right-6 w-12 h-12 border-t-4 border-r-4 border-[#ff00ff] shadow-[5px_-5px_0_#00ffff]" />
            <div className="absolute -bottom-6 -left-6 w-12 h-12 border-b-4 border-l-4 border-[#ff00ff] shadow-[-5px_5px_0_#00ffff]" />
            <div className="absolute -bottom-6 -right-6 w-12 h-12 border-b-4 border-r-4 border-[#ff00ff] shadow-[5px_5px_0_#00ffff]" />
            
            <SnakeGame onScoreChange={setCurrentScore} />
          </div>

          <div className="flex items-center gap-6">
             <Headset className="w-8 h-8 text-[#ff00ff] animate-pulse" />
             <div className="h-[2px] w-40 bg-gradient-to-r from-[#ff00ff] to-transparent" />
          </div>
        </motion.div>
      </main>

      {/* Industrial Footer */}
      <footer className="w-full max-w-7xl mx-auto px-6 py-12 flex flex-col sm:flex-row justify-between items-center bg-[#00ffff]/5 border-t border-[#00ffff]/20 z-10 gap-6">
        <div className="text-[10px] font-mono text-[#00ffff]/40 uppercase tracking-[0.5em] glitch" data-text="ENCRYPTED_SIGNATURE_2026">
           ENCRYPTED_SIGNATURE_2026 // NULL_SEC_ENG
        </div>
        
        <div className="flex gap-1">
           {Array.from({ length: 20 }).map((_, i) => (
             <div key={i} className={`w-1 h-3 ${i % 2 === 0 ? 'bg-[#ff00ff]' : 'bg-[#00ffff]'}`} style={{ opacity: Math.random() * 0.5 + 0.1 }} />
           ))}
        </div>

        <div className="flex items-center gap-4 text-[9px] font-mono text-[#ff00ff] tracking-tighter">
           <span>CONNECTION_TYPE: VOID_FIBER</span>
           <div className="w-2 h-2 bg-[#00ffff] rounded-full animate-ping" />
        </div>
      </footer>
    </div>
  );
}
