import React from 'react';
import { Mail, Github, Linkedin, ArrowUp, Sparkles, MapPin, GraduationCap, Heart } from 'lucide-react';
import { profileData } from '../data/portfolioData';
import Reveal from './Reveal';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="kontak" className="pt-16 pb-12 px-4 sm:px-6 lg:px-8 border-t border-cream-200/90 relative bg-gradient-to-b from-transparent to-[#FAF5EC]/70">
      <div className="max-w-6xl mx-auto">
        
        {/* Main CTA Collaboration Card */}
        <Reveal delay={0} y={26}>
          <div className="bg-gradient-to-r from-pink-100/90 via-purple-100/90 to-emerald-100/80 rounded-3xl p-8 sm:p-10 border border-white shadow-soft-lg mb-14 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden">
            
            <div className="relative z-10 max-w-lg">
              <span className="text-xs font-bold uppercase tracking-wider text-pink-700 bg-white/70 px-3 py-1 rounded-full border border-pink-200">
                Let's Connect & Collaborate
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-charcoal mt-3">
                Tertarik Berkolaborasi atau Menawarkan Posisi Magang?
              </h3>
              <p className="text-sm text-charcoal-soft mt-2 leading-relaxed">
                Saya siap berkontribusi penuh dengan kemampuan Back-End, Web Development, dan rasa ingin tahu yang tinggi. Mari diskusikan peluang!
              </p>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row items-center gap-3 shrink-0">
              <a
                href={`mailto:${profileData.socials.email}`}
                className="px-6 py-3.5 rounded-2xl bg-charcoal text-white font-bold text-xs sm:text-sm flex items-center gap-2 hover:bg-black hover:scale-105 active:scale-95 transition-all shadow-soft cursor-pointer"
              >
                <Mail className="w-4 h-4 text-pink-300" />
                <span>Email: {profileData.socials.email}</span>
              </a>
            </div>

          </div>
        </Reveal>

        {/* Footer Navigation & Columns */}
        <Reveal delay={120} y={20}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-cream-200">
          
          {/* Identity column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-400 to-purple-400 flex items-center justify-center font-heading font-extrabold text-white text-xs">
                TR
              </div>
              <span className="font-heading font-bold text-base text-charcoal">
                Tasya Rismala
              </span>
            </div>
            
            <p className="mt-3 text-xs sm:text-sm text-charcoal-muted leading-relaxed max-w-sm">
              Mahasiswa D3 Manajemen Informatika Politeknik Negeri Lampung. Mengembangkan solusi web dan aplikasi yang fungsional, terstruktur, dan memperhatikan estetika antarmuka.
            </p>

            <div className="mt-4 flex items-center gap-3 text-xs text-charcoal-muted">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-pink-500" />
                Bandar Lampung
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5 text-purple-500" />
                Polinela
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal mb-3">
              Tautan Navigasi
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-charcoal-muted">
              <li>
                <a href="#beranda" className="hover:text-pink-600 transition-colors">Beranda</a>
              </li>
              <li>
                <a href="#tentang" className="hover:text-pink-600 transition-colors">Tentang Saya & Perjalanan</a>
              </li>
              <li>
                <a href="#portofolio" className="hover:text-pink-600 transition-colors">Portofolio & Sertifikasi</a>
              </li>
              <li>
                <a href="#teknologi" className="hover:text-pink-600 transition-colors">Teknologi & Tools</a>
              </li>
              <li>
                <a href="#guestbook" className="hover:text-pink-600 transition-colors">Guestbook & Tinggalkan Pesan</a>
              </li>
            </ul>
          </div>

          {/* Social Profiles */}
          <div className="md:col-span-3 flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal mb-3">
                Koneksi Sosial
              </h4>
              <div className="flex items-center gap-2">
                <a
                  href={profileData.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-xl bg-white border border-cream-200 flex items-center justify-center text-charcoal hover:text-black hover:border-charcoal transition-all shadow-xs"
                  title="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={profileData.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-xl bg-white border border-cream-200 flex items-center justify-center text-charcoal hover:text-blue-600 hover:border-blue-400 transition-all shadow-xs"
                  title="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${profileData.socials.email}`}
                  className="w-8 h-8 rounded-xl bg-white border border-cream-200 flex items-center justify-center text-charcoal hover:text-emerald-600 hover:border-emerald-400 transition-all shadow-xs"
                  title="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Back to top button */}
            <button
              onClick={scrollToTop}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-charcoal-muted hover:text-charcoal transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5 text-pink-500" />
              Kembali ke atas
            </button>
          </div>

        </div>
      </Reveal>

        {/* Bottom Copyright */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-charcoal-muted">
          <div>
            © {new Date().getFullYear()} <strong>Tasya Rismala</strong> • All Rights Reserved.
          </div>
          <div className="flex items-center gap-1 font-medium">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 fill-pink-500 text-pink-500" />
            <span>using React, Tailwind CSS & Three.js</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

