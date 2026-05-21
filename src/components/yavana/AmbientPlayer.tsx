'use client';

import { useState, useRef, useCallback } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Slider } from '@/components/ui/slider';

export default function AmbientPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(40);
  const [showVolume, setShowVolume] = useState(false);

  // Audio refs
  const audioContextRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const oscillator1Ref = useRef<OscillatorNode | null>(null);
  const oscillator2Ref = useRef<OscillatorNode | null>(null);
  const filterRef = useRef<BiquadFilterNode | null>(null);

  const startAudio = useCallback(() => {
    // Create AudioContext on first user interaction to satisfy autoplay policy
    if (!audioContextRef.current) {
      audioContextRef.current = new AudioContext();
    }

    const ctx = audioContextRef.current;

    // Resume context if suspended (autoplay restriction)
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    // Create gain node for volume control
    const gainNode = ctx.createGain();
    const maxVolume = 0.05; // Very subtle
    gainNode.gain.setValueAtTime((volume / 100) * maxVolume, ctx.currentTime);
    gainNodeRef.current = gainNode;

    // Create low-pass filter for warmth
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(200, ctx.currentTime);
    filter.Q.setValueAtTime(1, ctx.currentTime);
    filterRef.current = filter;

    // Create first oscillator - low drone
    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(60, ctx.currentTime);
    oscillator1Ref.current = osc1;

    // Create second oscillator - slightly different frequency for beating effect
    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(62, ctx.currentTime); // 2Hz difference creates beating
    oscillator2Ref.current = osc2;

    // Connect: oscillators -> filter -> gain -> destination
    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    // Start oscillators
    osc1.start();
    osc2.start();
  }, [volume]);

  const stopAudio = useCallback(() => {
    try {
      if (oscillator1Ref.current) {
        oscillator1Ref.current.stop();
        oscillator1Ref.current.disconnect();
        oscillator1Ref.current = null;
      }
      if (oscillator2Ref.current) {
        oscillator2Ref.current.stop();
        oscillator2Ref.current.disconnect();
        oscillator2Ref.current = null;
      }
      if (filterRef.current) {
        filterRef.current.disconnect();
        filterRef.current = null;
      }
      if (gainNodeRef.current) {
        gainNodeRef.current.disconnect();
        gainNodeRef.current = null;
      }
    } catch {
      // Ignore errors from already-stopped nodes
    }
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      stopAudio();
      setIsPlaying(false);
    } else {
      startAudio();
      setIsPlaying(true);
    }
  };

  const handleVolumeChange = (value: number[]) => {
    const newVolume = value[0];
    setVolume(newVolume);

    // Update gain in real-time
    if (gainNodeRef.current && audioContextRef.current) {
      const maxVolume = 0.05;
      gainNodeRef.current.gain.setValueAtTime(
        (newVolume / 100) * maxVolume,
        audioContextRef.current.currentTime
      );
    }
  };

  return (
    <div
      className="fixed bottom-6 right-6 z-40 flex items-end gap-3"
      onMouseEnter={() => setShowVolume(true)}
      onMouseLeave={() => setShowVolume(false)}
    >
      {/* Volume slider - appears on hover */}
      <AnimatePresence>
        {showVolume && isPlaying && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.3 }}
            className="bg-ivory/90 backdrop-blur-sm border border-gold/15 rounded-full px-3 py-2 shadow-[0_2px_12px_rgba(0,0,0,0.04)] flex items-center"
          >
            <Slider
              value={[volume]}
              min={0}
              max={100}
              step={1}
              onValueChange={handleVolumeChange}
              className="w-20"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main play/pause button */}
      <motion.button
        onClick={togglePlay}
        className="relative w-12 h-12 rounded-full glass-warm shadow-[0_4px_20px_rgba(196,169,106,0.15)] flex items-center justify-center transition-all duration-500 hover:shadow-[0_6px_30px_rgba(196,169,106,0.25)]"
        whileTap={{ scale: 0.95 }}
        aria-label={isPlaying ? 'Pause ambient sound' : 'Play ambient sound'}
      >
        {isPlaying ? (
          <Volume2 size={18} className="text-olive-dark" />
        ) : (
          <VolumeX size={18} className="text-charcoal-light/50" />
        )}

        {/* Pulsing ring animation when playing */}
        <AnimatePresence>
          {isPlaying && (
            <>
              <motion.div
                initial={{ scale: 1, opacity: 0.6 }}
                animate={{ scale: 1.8, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
                className="absolute inset-0 rounded-full border border-gold/30"
              />
              <motion.div
                initial={{ scale: 1, opacity: 0.4 }}
                animate={{ scale: 2.2, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut', delay: 0.4 }}
                className="absolute inset-0 rounded-full border border-gold/20"
              />
            </>
          )}
        </AnimatePresence>

        {/* Waveform animation when playing */}
        <AnimatePresence>
          {isPlaying && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="absolute -top-1 -right-1 flex items-end gap-[2px]"
            >
              {[12, 8, 14, 6, 10].map((height, i) => (
                <motion.div
                  key={i}
                  className="w-[2px] bg-gold/60 rounded-full"
                  animate={{
                    height: [height * 0.5, height, height * 0.5],
                  }}
                  transition={{
                    duration: 0.8 + i * 0.15,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Elegant tooltip with arrow */}
      <div className="absolute bottom-full right-0 mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="relative bg-ivory px-4 py-2 rounded-lg shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-gold/10">
          <span className="text-xs font-sans text-charcoal-light/60 whitespace-nowrap tracking-wide">
            {isPlaying ? 'Ambient Sound On' : 'Ambient Sound'}
          </span>
          {/* Arrow */}
          <div className="absolute -bottom-1.5 right-4 w-3 h-3 bg-ivory border-r border-b border-gold/10 transform rotate-45" />
        </div>
      </div>
    </div>
  );
}
