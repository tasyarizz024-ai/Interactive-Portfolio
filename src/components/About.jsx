import React from 'react';
import { BookOpen, Compass, HeartHandshake, CheckCircle } from 'lucide-react';
import { profileData } from '../data/portfolioData';
import Reveal from './Reveal';

export default function About() {
  const getBadgeBg = (color) => {
    switch (color) {
      case 'pink': return 'bg-pink-100 text-pink-700 border-pink-200';
      case 'lavender': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'mint': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'sky': return 'bg-sky-100 text-sky-700 border-sky-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <section id="tentang" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <Reveal delay={0} y={24}>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100/70 text-purple-800 text-xs font-bold tracking-wide uppercase mb-3">
              <Compass className="w-3.5 h-3.5 text-purple-600" />
              <span>Mengenal Lebih Dekat</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-charcoal tracking-tight">
              Cerita Perjalanan & Fondasi Belajar
            </h2>
            <p className="mt-3 text-sm sm:text-base text-charcoal-muted">
              Dari rasa penasaran bagaimana data bergerak di balik layar, hingga menciptakan solusi nyata bagi lingkungan kampus dan masyarakat.
            </p>
          </div>
        </Reveal>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          
          {/* Main Story Bento Card (Span 7) */}
          <Reveal delay={100} y={30} className="md:col-span-7 flex flex-col">
            <div className="w-full h-full bg-white/90 backdrop-blur-md rounded-3xl p-7 border border-white/90 shadow-soft flex flex-col justify-between relative overflow-hidden group hover:shadow-soft-lg transition-all">
              <div className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-gradient-to-br from-pink-200/40 to-purple-200/40 blur-2xl group-hover:scale-125 transition-transform duration-500 pointer-events-none" />

              <div>
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-pink-400 to-purple-400 text-white flex items-center justify-center mb-5 shadow-soft-colored">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold font-heading text-charcoal mb-3">
                  Tentang Saya & Minat Pengembangan
                </h3>
                <p className="text-sm text-charcoal-soft leading-relaxed mb-3">
                  Saya adalah mahasiswa Manajemen Informatika yang memiliki ketertarikan pada web development dan software development. Saya senang mengeksplorasi ide, mengembangkan tampilan website, serta memperhatikan detail agar hasil yang dibuat tidak hanya berfungsi dengan baik, tetapi juga memiliki tampilan yang menarik.
                </p>
                <p className="text-sm text-charcoal-soft leading-relaxed mb-3">
                  Saya memiliki pengalaman mengembangkan berbagai proyek berbasis web dan aplikasi, baik secara individu maupun dalam tim. Saya juga tertarik dengan perkembangan teknologi Artificial Intelligence (AI), khususnya penerapannya dalam pengembangan aplikasi dan integrasi AI ke dalam sistem.
                </p>
                <p className="text-sm text-charcoal-soft leading-relaxed">
                  Saya senang mempelajari teknologi baru, mencoba berbagai pendekatan, dan terus mengembangkan kemampuan melalui proyek-proyek yang saya kerjakan.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Academic & Vision Card (Span 5) */}
          <Reveal delay={200} y={30} className="md:col-span-5 flex flex-col">
            <div className="w-full h-full bg-gradient-to-br from-purple-50/90 via-pink-50/50 to-white/90 backdrop-blur-md rounded-3xl p-7 border border-white/90 shadow-soft flex flex-col justify-between hover:shadow-soft-lg transition-all">
              <div>
                <div className="w-10 h-10 rounded-2xl bg-white text-purple-600 flex items-center justify-center mb-5 shadow-soft-sm border border-purple-200">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold font-heading text-charcoal mb-2">
                  Pendidikan & Kesiapan Kolaborasi
                </h3>
                <p className="text-sm text-charcoal-soft leading-relaxed mb-4">
                  Saat ini menempuh pendidikan di <strong className="text-charcoal font-semibold">D3 Manajemen Informatika - Politeknik Negeri Lampung</strong> (Tahun masuk 2024, Semester 5, estimasi lulus 2027). Terbuka untuk peluang magang maupun kolaborasi dalam pengembangan sistem berbasis web dan aplikasi.
                </p>
              </div>

              <div className="bg-white/80 rounded-2xl p-4 border border-purple-100 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span className="text-xs font-bold text-charcoal">Area Kontribusi:</span>
                </div>
                <ul className="text-xs text-charcoal-muted space-y-1.5">
                  <li>• Web & Application Development (Frontend & Backend)</li>
                  <li>• Perancangan Database Relasional (MySQL) & PHP Native</li>
                  <li>• Eksplorasi Teknologi AI & Kolaborasi Proyek via Git/GitHub</li>
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Quick Stats Bento Cards (4 Grid Columns) */}
          {profileData.stats.map((stat, idx) => (
            <Reveal key={idx} delay={250 + idx * 80} y={24} className="md:col-span-3 flex flex-col">
              <div className="w-full h-full bg-white/90 backdrop-blur-md rounded-3xl p-5 border border-white/90 shadow-soft hover:shadow-card-hover hover:-translate-y-1 transition-all duration-200">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-charcoal-muted">{stat.label}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${getBadgeBg(stat.color)}`}>
                    {stat.badge}
                  </span>
                </div>
                <div className="text-2xl font-extrabold font-heading text-charcoal tracking-tight">
                  {stat.value}
                </div>
                <p className="text-xs text-charcoal-muted mt-1 font-medium">
                  {stat.subtext}
                </p>
              </div>
            </Reveal>
          ))}

        </div>

      </div>
    </section>
  );
}
