import React, { useState } from 'react';
import { ArrowRight, Sparkles, Mail, Github, Linkedin, GraduationCap, MapPin } from 'lucide-react';
import { profileData } from '../data/portfolioData';

export default function Hero() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Soft 3D tilt calculation on mouse move
  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotateX = -(y / (rect.height / 2)) * 8; // subtle max 8 deg
    const rotateY = (x / (rect.width / 2)) * 8;
    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="beranda" className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column: Headline & Intro */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Status Badge Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-cream-200 shadow-soft-sm text-xs font-semibold text-charcoal mb-5 backdrop-blur-md">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span>{profileData.status}</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-charcoal tracking-tight leading-[1.25] pb-1">
            Halo, saya{' '}
            <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 font-extrabold pb-2 pr-1">
              Tasya Rismala
            </span>
          </h1>

          {/* Subtitle / Focus */}
          <p className="mt-5 text-lg sm:text-xl text-charcoal-soft font-normal leading-relaxed max-w-xl">
            Mahasiswa <span className="font-semibold text-charcoal">D3 Manajemen Informatika Politeknik Negeri Lampung</span> (Semester 5). Berfokus pada{' '}
            <span className="font-semibold text-indigo-700 bg-indigo-50 px-1.5 py-0.5 rounded-md">Web Development</span> dan{' '}
            <span className="font-semibold text-pink-700 bg-pink-50 px-1.5 py-0.5 rounded-md">Software Development</span>.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <button
              onClick={() => scrollToSection('portofolio')}
              className="px-6 py-3.5 rounded-2xl bg-charcoal text-white font-bold text-sm flex items-center justify-center gap-2 hover:bg-charcoal-soft transition-all duration-200 shadow-soft hover:shadow-soft-lg hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              <span>Lihat Projek Saya</span>
              <ArrowRight className="w-4 h-4 text-pink-300" />
            </button>

            <button
              onClick={() => scrollToSection('kontak')}
              className="px-6 py-3.5 rounded-2xl bg-white text-charcoal font-bold text-sm border border-cream-300/80 hover:border-pink-300 hover:bg-pink-50/40 transition-all duration-200 shadow-soft-sm hover:shadow-soft hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Mail className="w-4 h-4 text-pink-500" />
              <span>Hubungi Saya</span>
            </button>
          </div>

          {/* Social Icons Bar */}
          <div className="mt-9 flex items-center gap-3">
            <span className="text-xs font-semibold text-charcoal-muted uppercase tracking-wider">
              Temukan Saya:
            </span>
            <div className="flex items-center gap-2">
              <a
                href={profileData.socials.github}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-white border border-cream-200 shadow-soft-sm flex items-center justify-center text-charcoal hover:text-black hover:border-charcoal hover:scale-110 transition-all cursor-pointer"
                title="GitHub @tasyarizz024-ai"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profileData.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-white border border-cream-200 shadow-soft-sm flex items-center justify-center text-charcoal hover:text-blue-600 hover:border-blue-400 hover:scale-110 transition-all cursor-pointer"
                title="LinkedIn Tasya Rismala"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${profileData.socials.email}`}
                className="w-9 h-9 rounded-xl bg-white border border-cream-200 shadow-soft-sm flex items-center justify-center text-charcoal hover:text-emerald-600 hover:border-emerald-300 hover:scale-110 transition-all cursor-pointer"
                title="Email Tasya Rismala"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Right Column: Interactive 3D Tilt Student ID / Profile Card */}
        <div className="lg:col-span-5 flex justify-center perspective-1000">
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              transition: tilt.x === 0 && tilt.y === 0 ? 'transform 0.5s ease-out' : 'transform 0.08s ease-out',
            }}
            className="w-full max-w-sm rounded-3xl bg-white/90 backdrop-blur-xl p-6 border border-white/80 shadow-soft-lg relative transition-shadow hover:shadow-card-hover group select-none"
          >
            {/* Top decorative lanyard hole / card header */}
            <div className="w-16 h-3 bg-cream-200 rounded-full mx-auto mb-4 flex items-center justify-center">
              <div className="w-6 h-1.5 bg-cream-300 rounded-full" />
            </div>

            {/* Header info */}
            <div className="flex items-center justify-between pb-4 border-b border-cream-200/80">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-pink-100 flex items-center justify-center text-pink-600 font-bold text-xs">
                  MI
                </div>
                <div>
                  <h4 className="text-xs font-bold text-charcoal">Politeknik Negeri Lampung</h4>
                  <p className="text-[10px] text-charcoal-muted">D3 Manajemen Informatika</p>
                </div>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 font-semibold border border-purple-200/60">
                Semester 5
              </span>
            </div>

            {/* Profile Avatar & Graphic */}
            <div className="my-5 relative flex flex-col items-center">
              <div className="relative">
                {/* Soft gradient border */}
                <div className="w-32 h-32 rounded-3xl bg-gradient-to-tr from-[#F9A8D4] via-[#C4B5FD] to-[#6EE7B7] p-1 shadow-soft-colored-purple">
                  {/* Avatar Photo Container */}
                  <div className="w-full h-full rounded-[22px] bg-gradient-to-b from-purple-50 to-pink-50 flex flex-col items-center justify-center overflow-hidden relative">
                    <img
                      src="/profile.jpg"
                      alt="Tasya Rismala"
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </div>
              </div>

              {/* Name & Title */}
              <h3 className="mt-4 text-xl font-bold font-heading text-charcoal">
                Tasya Rismala
              </h3>
              <p className="text-xs font-semibold text-charcoal-muted flex items-center gap-1.5 mt-0.5">
                <GraduationCap className="w-3.5 h-3.5 text-purple-600" />
                D3 Manajemen Informatika Polinela
              </p>
              <div className="flex items-center gap-1 text-[11px] text-charcoal-light mt-1">
                <MapPin className="w-3 h-3 text-pink-400" />
                Bandar Lampung, Indonesia
              </div>
            </div>

            {/* Card Highlights */}
            <div className="bg-cream-100/70 rounded-2xl p-3 border border-cream-200/80 grid grid-cols-2 gap-2 text-center">
              <div className="bg-white/90 p-2 rounded-xl border border-white">
                <span className="block text-[10px] text-charcoal-muted uppercase font-semibold">Spesialisasi</span>
                <span className="text-xs font-bold text-indigo-700">Full-Stack & Web</span>
              </div>
              <div className="bg-white/90 p-2 rounded-xl border border-white">
                <span className="block text-[10px] text-charcoal-muted uppercase font-semibold">Fokus Minat</span>
                <span className="text-xs font-bold text-pink-700">AI & Software Dev</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

