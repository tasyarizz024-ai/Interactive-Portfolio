import React, { useState, useEffect } from 'react';

export default function Preloader({ onLoaded }) {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setFadeOut(true);
            setTimeout(() => {
              if (onLoaded) onLoaded();
            }, 400);
          }, 150);
          return 100;
        }
        // Smooth organic increment
        const inc = Math.floor(Math.random() * 16) + 12;
        return Math.min(prev + inc, 100);
      });
    }, 60);

    return () => clearInterval(timer);
  }, [onLoaded]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FFFDF9] transition-opacity duration-400 ${
        fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative z-10 flex flex-col items-center px-6 text-center select-none">
        {/* Animated Monogram Emblem (Naik Turun) */}
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#F9A8D4] via-[#C4B5FD] to-[#6EE7B7] p-1 shadow-soft-colored mb-5 flex items-center justify-center animate-bounce">
          <div className="w-full h-full bg-white rounded-xl flex items-center justify-center">
            <span className="font-heading font-extrabold text-base tracking-wider bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
              TR
            </span>
          </div>
        </div>

        {/* Clean Name without emojis/symbols */}
        <h2 className="text-xl font-bold font-heading text-charcoal tracking-tight">
          Tasya Rismala
        </h2>

        {/* Minimalist Slim Progress Bar */}
        <div className="w-44 h-1 bg-cream-200/80 rounded-full mt-5 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-500 rounded-full transition-all duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Clean Percentage */}
        <span className="mt-2.5 text-[11px] font-mono font-medium text-charcoal-muted tracking-wider">
          {progress}%
        </span>
      </div>
    </div>
  );
}
