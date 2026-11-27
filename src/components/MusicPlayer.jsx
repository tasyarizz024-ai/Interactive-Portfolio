import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music2, Volume2, VolumeX, Sparkles, Disc, Radio } from 'lucide-react';
import { playlistData } from '../data/portfolioData';

/**
 * Daily Rotation Music Widget
 * "A Little Music, A Lot of Ideas"
 * Aesthetic Spotify-style playlist card with interactive playback & relaxing synth chime engine
 */
export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(25);
  const [isMuted, setIsMuted] = useState(false);
  const audioCtxRef = useRef(null);
  const timerRef = useRef(null);

  const currentTrack = playlistData[currentTrackIndex];

  // Web Audio Synth ambient chime generator for real interactive audio
  const playChime = (freq) => {
    if (isMuted) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContext();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq || 440, ctx.currentTime);

      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.2);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 1.2);
    } catch (e) {
      console.log('Web Audio tone preview:', e);
    }
  };

  const togglePlay = () => {
    const nextState = !isPlaying;
    setIsPlaying(nextState);
    if (nextState) {
      playChime(currentTrack.synthNote);
    }
  };

  const handleNext = () => {
    const nextIndex = (currentTrackIndex + 1) % playlistData.length;
    setCurrentTrackIndex(nextIndex);
    setProgress(0);
    if (isPlaying) {
      playChime(playlistData[nextIndex].synthNote);
    }
  };

  const handlePrev = () => {
    const prevIndex = (currentTrackIndex - 1 + playlistData.length) % playlistData.length;
    setCurrentTrackIndex(prevIndex);
    setProgress(0);
    if (isPlaying) {
      playChime(playlistData[prevIndex].synthNote);
    }
  };

  // Progress simulation while playing
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            handleNext();
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isPlaying, currentTrackIndex]);

  return (
    <section id="musik" className="py-16 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-100/80 text-pink-700 text-xs font-bold tracking-wide uppercase mb-3">
            <Radio className="w-3.5 h-3.5 text-pink-600 animate-pulse" />
            <span>Daily Rotation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-charcoal tracking-tight">
            A Little Music, A Lot of Ideas
          </h2>
          <p className="mt-2 text-sm text-charcoal-muted">
            Playlist andalan yang menemani Tasya saat eksplorasi kode, merancang database, dan mencari inspirasi.
          </p>
        </div>

        {/* Music Player Card */}
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white shadow-soft-lg relative overflow-hidden">
          
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-pink-200/30 via-purple-200/20 to-transparent blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center relative z-10">
            
            {/* Left: Album Vinyl / Art */}
            <div className="md:col-span-4 flex flex-col items-center">
              <div className="relative group">
                {/* Vinyl Record Behind Cover */}
                <div
                  className={`absolute -right-4 top-2 w-36 h-36 rounded-full bg-charcoal flex items-center justify-center shadow-lg transition-transform duration-700 ${
                    isPlaying ? 'rotate-180 translate-x-3' : 'translate-x-0'
                  }`}
                >
                  <div className="w-12 h-12 rounded-full border-4 border-slate-700 flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-pink-400" />
                  </div>
                </div>

                {/* Album Cover Art */}
                <div className="w-40 h-40 rounded-2xl overflow-hidden shadow-soft-lg relative z-10 border-2 border-white">
                  <img
                    src={currentTrack.cover}
                    alt={currentTrack.title}
                    className={`w-full h-full object-cover transition-transform duration-500 ${
                      isPlaying ? 'scale-105' : 'scale-100'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-end p-2.5">
                    <span className="text-[10px] font-semibold text-white/90 bg-black/40 px-2 py-0.5 rounded-full backdrop-blur-sm">
                      {currentTrack.vibe}
                    </span>
                  </div>
                </div>
              </div>

              {/* Status Note */}
              <div className="mt-4 flex items-center gap-1.5 text-xs text-charcoal-muted font-medium">
                <Disc className={`w-3.5 h-3.5 text-pink-500 ${isPlaying ? 'animate-spin' : ''}`} />
                <span>{isPlaying ? 'Sedang Diputar (Ambient Mode)' : 'Klik Play untuk Mendengarkan'}</span>
              </div>
            </div>

            {/* Right: Controls & Playlist */}
            <div className="md:col-span-8 flex flex-col justify-between">
              
              {/* Header & Equalizer */}
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-bold text-pink-600 uppercase tracking-wider">
                    Coding Soundtrack
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold font-heading text-charcoal mt-0.5">
                    {currentTrack.title}
                  </h3>
                  <p className="text-sm text-charcoal-muted font-medium">
                    {currentTrack.artist}
                  </p>
                </div>

                {/* Equalizer animation */}
                <div className="flex items-end gap-1 h-7 px-2.5 py-1 bg-cream-100 rounded-xl border border-cream-200">
                  <div className={`w-1 rounded-full bg-pink-500 ${isPlaying ? 'animate-bar-1' : 'h-1'}`} />
                  <div className={`w-1 rounded-full bg-purple-500 ${isPlaying ? 'animate-bar-2' : 'h-2'}`} />
                  <div className={`w-1 rounded-full bg-indigo-500 ${isPlaying ? 'animate-bar-3' : 'h-1'}`} />
                  <div className={`w-1 rounded-full bg-emerald-500 ${isPlaying ? 'animate-bar-4' : 'h-3'}`} />
                  <div className={`w-1 rounded-full bg-pink-400 ${isPlaying ? 'animate-bar-5' : 'h-1.5'}`} />
                </div>
              </div>

              {/* Progress Bar */}
              <div className="my-5">
                <div className="w-full bg-cream-200 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-pink-500 to-purple-500 h-full rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex justify-between text-[11px] font-mono text-charcoal-muted mt-1.5">
                  <span>0:{(progress * 0.024).toFixed(0).padStart(2, '0')}</span>
                  <span>{currentTrack.duration}</span>
                </div>
              </div>

              {/* Player Controls Buttons */}
              <div className="flex items-center justify-between pb-4 border-b border-cream-200">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-2 rounded-xl text-charcoal-muted hover:text-charcoal hover:bg-cream-100 transition-colors cursor-pointer"
                  title={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
                </button>

                <div className="flex items-center gap-3">
                  <button
                    onClick={handlePrev}
                    className="p-2.5 rounded-full text-charcoal hover:bg-cream-100 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                    aria-label="Previous track"
                  >
                    <SkipBack className="w-5 h-5 fill-charcoal" />
                  </button>

                  <button
                    onClick={togglePlay}
                    className="w-12 h-12 rounded-full bg-gradient-to-tr from-pink-500 to-purple-600 text-white flex items-center justify-center shadow-soft-colored hover:scale-105 active:scale-95 transition-all cursor-pointer"
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                  >
                    {isPlaying ? (
                      <Pause className="w-5 h-5 fill-white" />
                    ) : (
                      <Play className="w-5 h-5 fill-white ml-0.5" />
                    )}
                  </button>

                  <button
                    onClick={handleNext}
                    className="p-2.5 rounded-full text-charcoal hover:bg-cream-100 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                    aria-label="Next track"
                  >
                    <SkipForward className="w-5 h-5 fill-charcoal" />
                  </button>
                </div>

                <div className="text-[11px] font-semibold text-charcoal-muted bg-cream-100 px-2.5 py-1 rounded-lg">
                  {currentTrackIndex + 1} / {playlistData.length}
                </div>
              </div>

              {/* Playlist Mini List */}
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
                {playlistData.map((item, idx) => {
                  const isCurrent = idx === currentTrackIndex;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setCurrentTrackIndex(idx);
                        setProgress(0);
                        setIsPlaying(true);
                        playChime(item.synthNote);
                      }}
                      className={`p-2 rounded-xl text-left transition-all cursor-pointer border ${
                        isCurrent
                          ? 'bg-pink-50/80 border-pink-200 text-pink-700 font-bold shadow-xs'
                          : 'bg-cream-50 hover:bg-cream-100/70 border-cream-200 text-charcoal'
                      }`}
                    >
                      <p className="text-xs truncate">{item.title}</p>
                      <p className="text-[10px] text-charcoal-muted truncate font-normal">{item.artist}</p>
                    </button>
                  );
                })}
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

