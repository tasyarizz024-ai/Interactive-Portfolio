import React, { useState, useEffect } from 'react';
import { Home, User, Briefcase, Cpu, MessageSquareHeart, Menu, X, Sparkles, Send } from 'lucide-react';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('beranda');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'beranda', label: 'Beranda', icon: Home },
    { id: 'tentang', label: 'Tentang Saya', icon: User },
    { id: 'portofolio', label: 'Portofolio', icon: Briefcase },
    { id: 'teknologi', label: 'Teknologi', icon: Cpu },
    { id: 'guestbook', label: 'Guestbook', icon: MessageSquareHeart },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Section tracking
      const sections = ['beranda', 'tentang', 'portofolio', 'teknologi', 'guestbook'];
      const current = sections.find((sec) => {
        const el = document.getElementById(sec);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 200 && rect.bottom >= 200;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Floating Pill Navbar on Desktop */}
      <header className="fixed top-5 inset-x-0 z-40 flex justify-center px-4 transition-all duration-300">
        <nav
          className={`w-full max-w-4xl mx-auto flex items-center justify-between px-4 sm:px-6 py-2.5 rounded-full transition-all duration-300 ${
            isScrolled
              ? 'bg-white/85 backdrop-blur-md shadow-soft-lg border border-white/80'
              : 'bg-white/65 backdrop-blur-sm shadow-soft border border-white/60'
          }`}
        >
          {/* Brand Logo with cute sparkle */}
          <button
            onClick={() => scrollToSection('beranda')}
            className="flex items-center gap-2.5 group cursor-pointer text-left"
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#F9A8D4] via-[#C4B5FD] to-[#6EE7B7] p-0.5 shadow-sm group-hover:scale-105 transition-transform duration-200">
              <div className="w-full h-full bg-white rounded-full flex items-center justify-center font-heading font-extrabold text-sm text-charcoal">
                TR
              </div>
            </div>
            <div className="hidden xs:flex flex-col">
              <span className="font-heading font-bold text-sm tracking-tight text-charcoal flex items-center gap-1 group-hover:text-pink-600 transition-colors">
                Tasya Rismala
                <Sparkles className="w-3.5 h-3.5 text-pink-400 group-hover:rotate-45 transition-transform" />
              </span>
              <span className="text-[10px] text-charcoal-muted font-medium -mt-0.5">
                Politeknik Negeri Lampung
              </span>
            </div>
          </button>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-1 bg-cream-100/80 p-1 rounded-full border border-cream-200/60">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-white text-charcoal shadow-sm shadow-slate-200 font-bold scale-[1.02]'
                      : 'text-charcoal-muted hover:text-charcoal hover:bg-white/50'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-pink-500' : 'text-charcoal-muted'}`} />
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Contact CTA Button & Mobile Menu Toggle */}
          <div className="flex items-center gap-2">
            <a
              href="#kontak"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('kontak');
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-charcoal bg-gradient-to-r from-[#F9A8D4]/50 via-[#C4B5FD]/50 to-[#6EE7B7]/50 hover:from-[#F9A8D4] hover:via-[#C4B5FD] hover:to-[#6EE7B7] border border-white/80 shadow-soft-sm hover:shadow-soft transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Hubungi Saya</span>
            </a>

            {/* Mobile hamburger button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-9 h-9 rounded-full bg-cream-100 flex items-center justify-center text-charcoal hover:bg-cream-200 transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 md:hidden bg-charcoal/20 backdrop-blur-sm animate-fade-in" onClick={() => setMobileMenuOpen(false)}>
          <div
            className="fixed top-20 inset-x-4 bg-white/95 backdrop-blur-md rounded-3xl p-5 shadow-soft-lg border border-cream-200/80 flex flex-col gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="pb-2 border-b border-cream-200/80 flex items-center justify-between">
              <span className="text-xs font-semibold text-charcoal-muted uppercase tracking-wider">
                Navigasi Menu
              </span>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-pink-100 text-pink-700 font-medium">
                D3 MI Polinela
              </span>
            </div>

            <div className="flex flex-col gap-1 py-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-2xl text-sm font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-pink-50 to-purple-50 text-pink-600 font-bold'
                        : 'text-charcoal hover:bg-cream-100'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-pink-500' : 'text-charcoal-muted'}`} />
                    {item.label}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => scrollToSection('kontak')}
              className="mt-2 w-full py-2.5 rounded-2xl bg-gradient-to-r from-[#F9A8D4] via-[#C4B5FD] to-[#6EE7B7] text-charcoal font-bold text-xs flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Hubungi Saya (Kontak)
            </button>
          </div>
        </div>
      )}
    </>
  );
}

