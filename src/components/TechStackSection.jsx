import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import Reveal from './Reveal';

/**
 * Skills & Technologies Component
 * Built matching the reference layout from lamzdev.com:
 * - 4-column responsive grid of compact pill/rectangle cards
 * - Real official brand SVG logos (not generic text/icons)
 * - Name + Role/Category
 * - Interactive hover & touch animations with glowing border highlight
 * - No fake percentages, properly categorized
 */
export default function TechStackSection() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = [
    { id: 'All', label: 'Semua' },
    { id: 'Languages', label: 'Programming Languages' },
    { id: 'Frontend', label: 'Frontend' },
    { id: 'Backend', label: 'Backend & Database' },
    { id: 'Mobile', label: 'Mobile' },
    { id: 'Tools', label: 'Tools & Platforms' },
    { id: 'AI', label: 'AI & Exploration' },
  ];

  const technologies = [
    // Programming Languages & Frontend
    {
      name: "HTML5 & CSS3",
      role: "Frontend Core",
      category: "Frontend",
      svg: (
        <svg viewBox="0 0 24 24" className="w-7 h-7">
          <path fill="#E34F26" d="M1.5 0h21l-1.9 21.2L12 24l-8.6-2.8L1.5 0z" />
          <path fill="#EF652A" d="M12 22l7.1-2.3 1.6-17.7H12v20z" />
          <path fill="#FFF" d="M12 10.4H8.4l-.2-2.7H12V5H5.4l.7 8.2H12v-2.8zm0 5.9l-3.3-1-.2-2.2H5.7l.4 4.5 5.9 1.6v-2.9z" />
        </svg>
      )
    },
    {
      name: "JavaScript",
      role: "Programming Language",
      category: "Languages",
      svg: (
        <svg viewBox="0 0 24 24" className="w-7 h-7 rounded-lg overflow-hidden">
          <rect width="24" height="24" rx="4" fill="#F7DF1E" />
          <path fill="#000" d="M7 17.5c0 1.2.7 2 2 2 1.3 0 2-.8 2-2V11H9.3v6.5H8.5V11H7v6.5zm5.5 0c0 1.3.8 2 2.2 2 1.3 0 2.1-.8 2.1-2.1 0-1.2-.6-1.7-1.7-2.1l-.6-.3c-.6-.2-.9-.4-.9-.8 0-.4.3-.7.8-.7.6 0 .9.3 1 .8h1.5c-.1-1.3-.9-2-2.3-2-1.3 0-2.1.8-2.1 1.9 0 1.1.6 1.7 1.6 2.1l.6.3c.7.3.9.5.9.9 0 .5-.4.8-.9.8-.7 0-1.1-.4-1.2-.9h-1.6z" />
        </svg>
      )
    },
    {
      name: "PHP Native",
      role: "Backend Language",
      category: "Backend",
      svg: (
        <svg viewBox="0 0 24 24" className="w-7 h-7">
          <ellipse cx="12" cy="12" rx="10" ry="6" fill="#777BB4" />
          <path fill="#FFF" d="M7 10h2.5c.8 0 1.3.4 1.3 1.1 0 .8-.6 1.2-1.4 1.2H8.3v1.8H7V10zm1.3 1.5h1c.3 0 .5-.1.5-.4 0-.3-.2-.4-.5-.4h-1v.8zm4 0h1c.3 0 .5-.1.5-.4 0-.3-.2-.4-.5-.4h-1v.8zm-1.3-1.5h2.5c.8 0 1.3.4 1.3 1.1 0 .8-.6 1.2-1.4 1.2h-1.1v1.8H11V10zm5 0h1.3v4.1H16V10z" />
        </svg>
      )
    },
    {
      name: "Python",
      role: "Scripting & AI",
      category: "Languages",
      svg: (
        <svg viewBox="0 0 24 24" className="w-7 h-7">
          <path fill="#3776AB" d="M11.9 2c-3.1 0-5 .9-5 2.6V6h5v1H5.4c-2.4 0-4.4 1.6-4.4 4.3 0 2.6 1.8 4.2 4.2 4.2h1.6v-2.3c0-2.3 2-4.2 4.3-4.2h5V7.4c0-2.7-2.3-5.4-4.2-5.4zm-1.8 1.8a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z" />
          <path fill="#FFD43B" d="M12.1 22c3.1 0 5-.9 5-2.6V18h-5v-1h6.5c2.4 0 4.4-1.6 4.4-4.3 0-2.6-1.8-4.2-4.2-4.2h-1.6v2.3c0 2.3-2 4.2-4.3 4.2h-5v1.6c0 2.7 2.3 5.4 4.2 5.4zm1.8-1.8a.8.8 0 1 1 0-1.6.8.8 0 0 1 0-1.6z" />
        </svg>
      )
    },
    {
      name: "Dart",
      role: "Client-Optimized Language",
      category: "Languages",
      svg: (
        <svg viewBox="0 0 24 24" className="w-7 h-7">
          <path fill="#0175C2" d="M4.1 4.1h7.8L20 12l-4.1 7.9-7.8-7.9z" />
          <path fill="#02569B" d="M11.9 4.1L4.1 11.9l7.8 7.9h7.9L11.9 4.1z" />
          <path fill="#29B6F6" d="M4.1 4.1L12 12l-7.9 7.9V4.1z" />
        </svg>
      )
    },
    {
      name: "SQL & MySQL",
      role: "Relational Database",
      category: "Backend",
      svg: (
        <svg viewBox="0 0 24 24" className="w-7 h-7">
          <path fill="#00758F" d="M12 2C6.5 2 2 6.5 2 12c0 2.2.7 4.2 1.9 5.8l1.4-1.4C4.5 15.1 4 13.6 4 12c0-4.4 3.6-8 8-8s8 3.6 8 8c0 1.6-.5 3.1-1.3 4.4l1.4 1.4C21.3 16.2 22 14.2 22 12c0-5.5-4.5-10-10-10z" />
          <path fill="#F29111" d="M16.5 12c0 2.5-2 4.5-4.5 4.5S7.5 14.5 7.5 12 9.5 7.5 12 7.5s4.5 2 4.5 4.5z" />
        </svg>
      )
    },
    {
      name: "PostgreSQL",
      role: "Relational Database (Learning)",
      category: "Backend",
      svg: (
        <svg viewBox="0 0 24 24" className="w-7 h-7">
          <path fill="#336791" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 16.5v-2.8c1.8-.3 3-1.7 3-3.7 0-1.2-.5-2.2-1.3-2.9.4-.8.6-1.7.6-2.6 0-.8-.2-1.5-.5-2.1 1.4.9 2.4 2.4 2.6 4.2.8.2 1.5.8 1.5 1.7 0 1-.7 1.8-1.7 1.9-.3 2.8-2.3 5.1-5.2 6.3z" />
        </svg>
      )
    },
    {
      name: "Bootstrap",
      role: "CSS Framework",
      category: "Frontend",
      svg: (
        <svg viewBox="0 0 24 24" className="w-7 h-7">
          <rect width="24" height="24" rx="5" fill="#7952B3" />
          <path fill="#FFF" d="M8.5 6.5h3.8c1.5 0 2.5.8 2.5 2 0 .9-.5 1.6-1.3 1.8 1.1.2 1.8 1 1.8 2.1 0 1.4-1.1 2.3-2.8 2.3H8.5V6.5zm2.1 3.2h1.6c.5 0 .8-.3.8-.7s-.3-.7-.8-.7h-1.6v1.4zm0 3.2h1.8c.6 0 .9-.3.9-.8s-.3-.8-.9-.8h-1.8v1.6z" />
        </svg>
      )
    },
    {
      name: "React",
      role: "Frontend Library",
      category: "Frontend",
      svg: (
        <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#00D8FF" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#00D8FF" strokeWidth="1.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#00D8FF" strokeWidth="1.5" transform="rotate(120 12 12)" />
          <circle cx="12" cy="12" r="2" fill="#00D8FF" />
        </svg>
      )
    },
    {
      name: "Next.js",
      role: "Full-stack Framework",
      category: "Frontend",
      svg: (
        <svg viewBox="0 0 24 24" className="w-7 h-7">
          <circle cx="12" cy="12" r="11" fill="#000" />
          <path fill="#FFF" d="M14.6 16.5l-5.8-8v8H7.3V7.5h1.8l5.8 8V7.5h1.4v9h-1.7z" />
        </svg>
      )
    },
    {
      name: "Tailwind CSS",
      role: "CSS Framework (Learning)",
      category: "Frontend",
      svg: (
        <svg viewBox="0 0 24 24" className="w-7 h-7">
          <path fill="#06B6D4" d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z" />
        </svg>
      )
    },
    {
      name: "Node.js",
      role: "Backend Runtime",
      category: "Backend",
      svg: (
        <svg viewBox="0 0 24 24" className="w-7 h-7">
          <path fill="#539E43" d="M12 2l9 5.2v10.4L12 22.8 3 17.6V7.2L12 2zm0 2.3L4.8 8.5v7l7.2 4.2 7.2-4.2v-7L12 4.3z" />
          <path fill="#539E43" d="M12 8.5l-4 2.3v4.6l4 2.3 4-2.3v-4.6l-4-2.3z" />
        </svg>
      )
    },
    {
      name: "Express.js",
      role: "REST API Framework",
      category: "Backend",
      svg: (
        <svg viewBox="0 0 24 24" className="w-7 h-7">
          <path fill="#252525" d="M4 8h3l2 4 2-4h3l-3.5 6.5L14 21h-3l-2-4.2L7 21H4l3.5-6.5L4 8zm13 8c-1.7 0-3-1.3-3-3s1.3-3 3-3 3 1.3 3 3-1.3 3-3 3zm0-2c.6 0 1-.4 1-1s-.4-1-1-1-1 .4-1 1 .4 1 1 1z" />
        </svg>
      )
    },
    {
      name: "Flutter",
      role: "Cross-Platform Mobile",
      category: "Mobile",
      svg: (
        <svg viewBox="0 0 24 24" className="w-7 h-7">
          <path fill="#02569B" d="M14.3 2L4 12.3l3.2 3.2L20.7 2H14.3zm0 10.4l-4.8 4.8 4.8 4.8h6.4l-8-8 8-8h-6.4l-4.8 4.8z" />
          <path fill="#0175C2" d="M9.5 17.2l3.2 3.2h6.4l-6.4-6.4-3.2 3.2z" />
          <path fill="#29B6F6" d="M12.7 20.4l3.2 3.2h6.4l-6.4-6.4-3.2 3.2z" />
        </svg>
      )
    },
    {
      name: "Git & GitHub",
      role: "Version Control",
      category: "Tools",
      svg: (
        <svg viewBox="0 0 24 24" className="w-7 h-7">
          <path fill="#F05032" d="M23.6 10.8l-10.4-10.4a1.8 1.8 0 0 0-2.5 0L8.2 2.9l3.3 3.3c.7-.2 1.6 0 2.2.6.6.6.8 1.5.6 2.2l3.2 3.2c.7-.2 1.6 0 2.2.6.8.8.8 2.2 0 3-.8.8-2.2.8-3 0-.6-.6-.8-1.6-.6-2.2l-3-3v7.3c.2.2.4.4.5.6.8.8.8 2.2 0 3-.8.8-2.2.8-3 0-.8-.8-.8-2.2 0-3 .2-.3.5-.5.8-.6V9.8c-.3-.1-.6-.3-.8-.6-.6-.6-.8-1.6-.6-2.2L7 3.7.4 10.3a1.8 1.8 0 0 0 0 2.5l10.4 10.4a1.8 1.8 0 0 0 2.5 0l10.3-10.3c.7-.7.7-1.8 0-2.5z" />
        </svg>
      )
    },
    {
      name: "VS Code & Android Studio",
      role: "Development IDEs",
      category: "Tools",
      svg: (
        <svg viewBox="0 0 24 24" className="w-7 h-7">
          <path fill="#007ACC" d="M17.5 2.5l-10 9.2L3 8.3 1.5 9.5l4.3 3.5-4.3 3.5 1.5 1.2 4.5-3.4 10 9.2L22 21.5V4.5L17.5 2.5zm0 5v11l-7.3-6.5 7.3-6.5z" />
        </svg>
      )
    },
    {
      name: "Figma & Google Stitch",
      role: "UI/UX & Design Tools",
      category: "Tools",
      svg: (
        <svg viewBox="0 0 24 24" className="w-7 h-7">
          <path fill="#F24E1E" d="M8 2h4v4H8z" />
          <path fill="#FF7262" d="M12 2h4a4 4 0 0 1 4 4v0a4 4 0 0 1-4 4h-4V2z" />
          <path fill="#A259FF" d="M8 6h4v4H8z" />
          <path fill="#1ABCFE" d="M8 10h4v4H8z" />
          <circle cx="16" cy="12" r="4" fill="#0ACF83" />
          <path fill="#1ABCFE" d="M8 14h4a4 4 0 0 1 4 4v0a4 4 0 0 1-4 4 4 4 0 0 1-4-4v-4z" />
        </svg>
      )
    },
    {
      name: "Vercel & VPS",
      role: "Cloud Deployment",
      category: "Tools",
      svg: (
        <svg viewBox="0 0 24 24" className="w-7 h-7">
          <path fill="#000" d="M12 2L24 22H0L12 2z" />
        </svg>
      )
    },
    {
      name: "AI API & Chatbots",
      role: "AI-Assisted Dev & API",
      category: "AI",
      svg: (
        <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
          <circle cx="12" cy="12" r="10" stroke="#8B5CF6" strokeWidth="2" />
          <path d="M12 6v12M6 12h12" stroke="#EC4899" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    },
    {
      name: "AI Agents & IBM Granite",
      role: "AI Agents Exploration",
      category: "AI",
      svg: (
        <svg viewBox="0 0 24 24" className="w-7 h-7">
          <rect width="24" height="24" rx="4" fill="#0F62FE" />
          <path fill="#FFF" d="M6 12l6-6 6 6-6 6-6-6z" />
        </svg>
      )
    }
  ];

  const filteredTechnologies = activeCategory === 'All'
    ? technologies
    : technologies.filter(t => t.category === activeCategory);

  return (
    <section id="teknologi" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Heading */}
        <Reveal delay={0} y={24}>
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-charcoal tracking-tight">
              Skills & Technologies
            </h2>
            <p className="mt-2 text-sm text-charcoal-muted">
              Teknologi, framework, dan peralatan yang saya gunakan dalam pengembangan perangkat lunak.
            </p>
          </div>
        </Reveal>

        {/* Category Pills Filter */}
        <Reveal delay={80} y={20}>
          <div className="flex justify-center mb-8 overflow-x-auto pb-2">
            <div className="inline-flex items-center p-1.5 rounded-full bg-cream-100/90 border border-cream-200/80 shadow-soft-sm gap-1">
              {categories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-white text-charcoal shadow-sm shadow-slate-200 scale-102 font-extrabold'
                        : 'text-charcoal-muted hover:text-charcoal hover:bg-white/50'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* 4-Column Grid Cards matching lamzdev.com structure */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {filteredTechnologies.map((tech, idx) => (
            <Reveal
              key={tech.name}
              delay={Math.min((idx % 4) * 60, 240)}
              y={22}
              duration={0.65}
              className="flex flex-col"
            >
              <div
                className="w-full h-full group flex items-center gap-3.5 px-4 py-3.5 rounded-2xl select-none transition-all duration-300 ease-out border border-cream-200/90 bg-white/85 hover:bg-white hover:border-pink-300 hover:shadow-[0_12px_28px_-6px_rgba(244,114,182,0.28)] hover:-translate-y-1 hover:scale-[1.02] cursor-default"
              >
                {/* Official Brand SVG Logo */}
                <div className="w-10 h-10 rounded-xl bg-cream-50/80 border border-cream-200/60 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:rotate-2 transition-transform duration-200 shadow-xs">
                  {tech.svg}
                </div>

                {/* Info Text */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-bold font-heading text-charcoal truncate group-hover:text-pink-600 transition-colors">
                    {tech.name}
                  </h3>
                  <p className="text-[11px] text-charcoal-muted truncate font-medium mt-0.5">
                    {tech.role}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
