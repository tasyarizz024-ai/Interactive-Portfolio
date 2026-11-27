import React, { useEffect, useState } from 'react';

/**
 * Custom Cloud Components based on user reference:
 * Pure white fluffy puffy cumulus clouds with soft pastel lavender-blue shaded base
 */

export function FluffyCloud1({ className = "", style = {} }) {
  return (
    <svg
      viewBox="0 0 320 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`filter drop-shadow-[0_10px_20px_rgba(196,181,253,0.18)] select-none pointer-events-none ${className}`}
      style={style}
    >
      <path
        d="M50 145C30 145 15 130 18 110C20 95 32 84 48 83C52 60 72 42 96 42C108 42 119 47 127 55C136 32 160 16 188 16C224 16 254 42 258 78C274 79 288 92 290 108C292 128 276 145 255 145L50 145Z"
        fill="#E2E8F4"
      />
      <path
        d="M48 135C32 135 20 122 22 106C24 92 36 82 50 82C54 62 72 46 94 46C104 46 114 50 122 58C132 36 154 22 180 22C214 22 242 46 246 80C260 82 272 93 274 108C276 123 264 135 248 135L48 135Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function FluffyCloud2({ className = "", style = {} }) {
  return (
    <svg
      viewBox="0 0 280 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`filter drop-shadow-[0_10px_18px_rgba(196,181,253,0.18)] select-none pointer-events-none ${className}`}
      style={style}
    >
      <path
        d="M40 135C22 135 10 121 12 104C14 89 27 78 42 78C46 56 65 38 88 38C96 38 104 41 110 46C119 25 141 10 166 10C198 10 225 34 228 66C242 68 253 79 255 94C256 110 244 124 228 125L40 135Z"
        fill="#E2E8F4"
      />
      <path
        d="M38 126C24 126 14 114 16 100C18 88 28 78 42 78C46 58 64 42 85 42C92 42 99 45 105 49C114 30 135 16 158 16C188 16 213 38 216 68C228 70 238 80 240 92C242 107 230 120 216 120L38 126Z"
        fill="#FFFFFF"
      />
      <ellipse cx="158" cy="68" rx="45" ry="38" fill="#FFFFFF" />
    </svg>
  );
}

export function FluffyCloud3({ className = "", style = {} }) {
  return (
    <svg
      viewBox="0 0 340 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`filter drop-shadow-[0_10px_18px_rgba(196,181,253,0.16)] select-none pointer-events-none ${className}`}
      style={style}
    >
      <path
        d="M35 118C18 118 5 105 8 88C10 74 22 64 36 64C40 48 55 35 73 35C82 35 90 38 96 44C105 28 124 16 145 16C163 16 179 25 188 39C196 32 206 28 218 28C236 28 251 40 256 56C262 52 270 50 278 50C295 50 310 63 312 80C313 97 300 112 282 112L35 118Z"
        fill="#E4EAF5"
      />
      <path
        d="M35 110C20 110 9 99 11 84C13 72 23 62 36 62C40 48 53 36 70 36C78 36 86 40 92 45C100 30 118 20 138 20C155 20 170 28 178 41C186 35 196 31 206 31C223 31 237 42 242 57C248 53 255 51 263 51C278 51 292 63 294 78C295 93 283 106 268 106L35 110Z"
        fill="#FFFFFF"
      />
      <ellipse cx="138" cy="58" rx="42" ry="30" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * SkyDecorations Component (Lightweight, Balanced, Clean)
 * Reduced density as requested by user so the screen feels calm, elegant, and not cluttered.
 */
export default function SkyDecorations() {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 16;
      const y = (e.clientY / innerHeight - 0.5) * 16;
      setMouseOffset({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Reduced, subtle soft purple balloons (9 items distributed gently across page)
  const subtleBubbles = [
    { id: 1, top: '6%', left: '5%', size: 22, dur: '6s', delay: '0s', opacity: 0.45 },
    { id: 2, top: '12%', left: '88%', size: 28, dur: '7s', delay: '1s', opacity: 0.5 },
    { id: 3, top: '28%', left: '3%', size: 20, dur: '6.5s', delay: '0.5s', opacity: 0.4 },
    { id: 4, top: '35%', left: '94%', size: 24, dur: '7.5s', delay: '1.5s', opacity: 0.45 },
    { id: 5, top: '55%', left: '6%', size: 26, dur: '6.2s', delay: '0.8s', opacity: 0.4 },
    { id: 6, top: '62%', left: '92%', size: 22, dur: '7.2s', delay: '1.2s', opacity: 0.45 },
    { id: 7, top: '78%', left: '4%', size: 24, dur: '6.8s', delay: '0.3s', opacity: 0.4 },
    { id: 8, top: '85%', left: '89%', size: 28, dur: '7.0s', delay: '1.8s', opacity: 0.45 },
    { id: 9, top: '94%', left: '15%', size: 18, dur: '6.4s', delay: '0.6s', opacity: 0.35 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      
      {/* 1. Subtle, lightweight Soft Purple Balloons */}
      {subtleBubbles.map((b) => (
        <div
          key={b.id}
          className="absolute rounded-full transition-transform duration-700 ease-out"
          style={{
            top: b.top,
            left: b.left,
            width: `${b.size}px`,
            height: `${b.size}px`,
            opacity: b.opacity,
            animation: `float ${b.dur} ease-in-out ${b.delay} infinite`,
            transform: `translate(${mouseOffset.x * 0.3}px, ${mouseOffset.y * 0.3}px)`,
            background: 'radial-gradient(circle at 35% 30%, #F5F3FF 0%, #DDD6FE 38%, #C4B5FD 75%, #A78BFA 100%)',
            boxShadow: '0 3px 10px rgba(196, 181, 253, 0.35)',
          }}
        >
          <div
            className="absolute rounded-full bg-white/75"
            style={{
              top: '16%',
              left: '20%',
              width: `${Math.max(3, b.size * 0.25)}px`,
              height: `${Math.max(2, b.size * 0.16)}px`,
              transform: 'rotate(-35deg)',
            }}
          />
        </div>
      ))}

      {/* 2. Three Soft Elegant Fluffy Clouds (Border Framing, non-intrusive) */}
      
      {/* Top Left Cloud */}
      <div
        className="absolute transition-transform duration-700 ease-out"
        style={{
          top: '2%',
          left: '-2%',
          width: 'min(280px, 30vw)',
          transform: `translate(${mouseOffset.x * 0.5}px, ${mouseOffset.y * 0.5}px)`,
        }}
      >
        <FluffyCloud3 className="w-full h-auto opacity-70" />
      </div>

      {/* Top Right Cloud */}
      <div
        className="absolute transition-transform duration-700 ease-out"
        style={{
          top: '3%',
          right: '-1%',
          width: 'min(260px, 28vw)',
          transform: `translate(${-mouseOffset.x * 0.45}px, ${mouseOffset.y * 0.45}px)`,
        }}
      >
        <FluffyCloud2 className="w-full h-auto opacity-65" />
      </div>

      {/* Subtle Mid-Right Edge Cloud */}
      <div
        className="absolute transition-transform duration-700 ease-out"
        style={{
          top: '48%',
          right: '-3%',
          width: 'min(230px, 25vw)',
          transform: `translate(${-mouseOffset.x * 0.4}px, ${-mouseOffset.y * 0.4}px)`,
        }}
      >
        <FluffyCloud1 className="w-full h-auto opacity-60" />
      </div>

    </div>
  );
}
