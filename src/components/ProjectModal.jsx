import React, { useEffect } from 'react';
import { X, Github, ExternalLink, Calendar, User } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/40 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-cream-200 p-6 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-cream-100 hover:bg-cream-200 flex items-center justify-center text-charcoal transition-colors cursor-pointer"
          aria-label="Tutup detail projek"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-pink-100 text-pink-700">
            {project.category}
          </span>
          <span className="text-xs text-charcoal-muted font-medium flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {project.year}
          </span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-charcoal">
          {project.title}
        </h3>
        <p className="text-sm font-medium text-pink-600 mt-0.5">
          {project.subtitle}
        </p>

        {/* Hero Media (Image or Video) */}
        <div className="mt-5 rounded-2xl overflow-hidden border border-cream-200 shadow-sm max-h-80 bg-cream-100/50 flex items-center justify-center">
          {project.image.endsWith('.mp4') ? (
            <video
              src={project.image}
              controls
              autoPlay
              loop
              muted
              playsInline
              className="w-full max-h-80 object-cover object-center"
            />
          ) : (
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-center"
            />
          )}
        </div>

        {/* Tech Tags */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.map((tag, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-cream-100 text-charcoal border border-cream-200"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Description & Overview */}
        <div className="mt-6 space-y-4 text-sm text-charcoal-soft leading-relaxed">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal-muted mb-1.5">
              Deskripsi Proyek
            </h4>
            <p className="text-charcoal leading-relaxed">{project.description}</p>
          </div>

          <div className="p-4 rounded-2xl bg-cream-100/70 border border-cream-200/80">
            <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal-muted mb-1">
              Peran dalam Proyek
            </h4>
            <p className="text-xs font-semibold text-charcoal">{project.role}</p>
          </div>
        </div>

        {/* Action Buttons in Modal */}
        <div className="mt-8 pt-5 border-t border-cream-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 text-xs text-charcoal-muted font-medium">
            <User className="w-3.5 h-3.5 text-purple-500" />
            <span>Tipe: <strong>{project.category}</strong></span>
          </div>

          <div className="flex items-center gap-2">
            {project.demo && project.demo !== '#' && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-pink-500 text-white text-xs font-bold flex items-center gap-1.5 hover:bg-pink-600 transition-colors cursor-pointer shadow-sm"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demo</span>
              </a>
            )}

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-charcoal text-white text-xs font-bold flex items-center gap-1.5 hover:bg-black transition-colors cursor-pointer"
              >
                <Github className="w-4 h-4" />
                <span>Lihat Kode (GitHub)</span>
              </a>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
