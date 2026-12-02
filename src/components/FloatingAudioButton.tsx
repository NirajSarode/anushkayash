import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { audioSynth } from '../utils/audioSynth';

export const FloatingAudioButton: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(() => audioSynth.getIsPlaying());
  const [isMuted, setIsMuted] = useState<boolean>(() => audioSynth.getIsMuted());

  useEffect(() => {
    const unsubscribe = audioSynth.subscribe((playing, muted) => {
      setIsPlaying(playing);
      setIsMuted(muted);
    });
    return unsubscribe;
  }, []);

  const handleToggle = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isPlaying) {
      audioSynth.stop(true);
    } else {
      await audioSynth.start(true);
    }
  };

  const isAudioOn = isPlaying || !isMuted;

  return (
    <motion.button
      type="button"
      data-audio-toggle="true"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.94 }}
      onClick={handleToggle}
      onTouchEnd={(e) => e.stopPropagation()}
      aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
      title={isPlaying ? 'Mute Music' : !isMuted ? 'Music On — Tap to Play' : 'Play Music'}
      className={`fixed top-4 right-4 sm:top-5 sm:right-6 z-[9999] inline-flex items-center justify-center gap-2 min-w-[42px] min-h-[42px] rounded-full backdrop-blur-md border transition-all duration-300 cursor-pointer select-none pointer-events-auto ${
        isAudioOn
          ? `${isPlaying ? 'px-3' : 'p-2.5'} py-2.5 bg-[#8E0E16]/95 hover:bg-[#720A11] text-[#FAF7F2] border-[#D4AF37]/80 shadow-[0_8px_24px_rgba(142,14,22,0.32)]`
          : 'p-2.5 bg-[#FFFDF9]/92 hover:bg-white text-[#2E1015] border-[#D4AF37]/65 shadow-[0_8px_24px_rgba(46,16,21,0.14)]'
      }`}
    >
      {isPlaying ? (
        <>
          <Volume2 className="w-4 h-4 text-[#F3E5AB] shrink-0" />
          <div className="flex items-end gap-0.5 h-3.5" aria-hidden="true">
            <span className="w-0.5 bg-[#F3E5AB] rounded-full equalizer-bar-1" />
            <span className="w-0.5 bg-[#D4AF37] rounded-full equalizer-bar-2" />
            <span className="w-0.5 bg-[#F3E5AB] rounded-full equalizer-bar-3" />
          </div>
        </>
      ) : !isMuted ? (
        <Volume2 className="w-4 h-4 text-[#F3E5AB] shrink-0 animate-pulse" />
      ) : (
        <VolumeX className="w-4 h-4 text-[#8E0E16] shrink-0" />
      )}
    </motion.button>
  );
};
