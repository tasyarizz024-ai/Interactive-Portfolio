import React, { useState } from 'react';
import { 
  FolderKanban, 
  Award, 
  ExternalLink, 
  Github, 
  Eye, 
  Sparkles, 
  Building, 
  CheckCircle2 
} from 'lucide-react';
import { projectsData, certificatesData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import Reveal from './Reveal';

export default function PortfolioShowcase() {
  const [activeTab, setActiveTab] = useState('projects');
  const [selectedProject, setSelectedProject] = useState(null);

  const tabs = [
    { id: 'projects', label: 'Projects', count: projectsData.length, icon: FolderKanban },
    { id: 'certificates', label: 'Certificates', count: certificatesData.length, icon: Award },
  ];

  return (
    <section id="portofolio" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <Reveal delay={0} y={24}>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100/80 text-emerald-800 text-xs font-bold tracking-wide uppercase mb-3">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>Showcase Portofolio</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-charcoal tracking-tight">
              Karya & Kualifikasi
            </h2>
            <p className="mt-2 text-sm sm:text-base text-charcoal-muted">
              Koleksi aplikasi yang telah saya bangun serta sertifikasi kompetensi tervalidasi.
            </p>
          </div>
        </Reveal>

        {/* Tab Filters */}
        <Reveal delay={80} y={20}>
          <div className="flex justify-center mb-10 overflow-x-auto pb-2">
            <div className="inline-flex items-center p-1.5 rounded-full bg-cream-100 border border-cream-200/80 shadow-soft-sm gap-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-white text-charcoal shadow-sm shadow-slate-200 scale-102 font-extrabold'
                        : 'text-charcoal-muted hover:text-charcoal hover:bg-white/40'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-pink-500' : 'text-charcoal-muted'}`} />
                    <span>{tab.label}</span>
                    <span
                      className={`text-[11px] px-1.5 py-0.2 rounded-full font-mono ${
                        isActive ? 'bg-pink-100 text-pink-700 font-bold' : 'bg-cream-200 text-charcoal-muted'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Tab 1: PROJECTS SHOWCASE */}
        {activeTab === 'projects' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 animate-fade-in">
            {projectsData.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 100} y={26} className="flex flex-col">
                <div
                  className="w-full h-full bg-white/90 backdrop-blur-md rounded-3xl overflow-hidden border border-cream-200 shadow-soft hover:shadow-card-hover transition-all duration-300 flex flex-col group"
                >
                  {/* Project Media Banner (Video or Image) */}
                  <div className="relative h-52 sm:h-56 overflow-hidden bg-cream-100 flex items-center justify-center">
                    {project.image.endsWith('.mp4') ? (
                      <video
                        src={project.image}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[11px] font-bold text-charcoal border border-white/80 shadow-sm flex items-center gap-1.5">
                      {project.image.endsWith('.mp4') && (
                        <span className="w-2 h-2 rounded-full bg-pink-500 animate-pulse" />
                      )}
                      <span>{project.category}</span>
                    </div>
                    <div className="absolute top-3 right-3 bg-charcoal/80 backdrop-blur-sm px-2.5 py-0.5 rounded-full text-[11px] font-mono text-white">
                      {project.year}
                    </div>
                  </div>

                  {/* Project Body Info */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold font-heading text-charcoal group-hover:text-pink-600 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs text-charcoal-muted font-medium mt-1">
                        {project.subtitle}
                      </p>
                      <p className="mt-3 text-xs text-charcoal-soft line-clamp-3 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Tech Tags */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2.5 py-0.5 rounded-lg text-[11px] font-medium bg-cream-100 text-charcoal-soft border border-cream-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Card Actions */}
                    <div className="mt-6 pt-4 border-t border-cream-200 flex items-center justify-between">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-charcoal hover:text-pink-600 transition-colors cursor-pointer"
                      >
                        <Eye className="w-4 h-4 text-pink-500" />
                        <span>Details & Ringkasan</span>
                      </button>

                      <div className="flex items-center gap-2">
                        {project.demo && project.demo !== '#' && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer"
                            className="p-2 rounded-xl bg-pink-50 hover:bg-pink-100 text-pink-600 transition-colors cursor-pointer"
                            title="Live Demo"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2 rounded-xl bg-cream-100 hover:bg-cream-200 text-charcoal transition-colors cursor-pointer"
                          title="GitHub Repo"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      </div>
                    </div>

                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}

        {/* Tab 2: CERTIFICATES */}
        {activeTab === 'certificates' && (
          <div className="animate-fade-in space-y-6">
            {/* Google Drive Folder Banner */}
            <div className="bg-gradient-to-r from-purple-50/90 via-pink-50/70 to-white/95 rounded-3xl p-5 sm:p-6 border border-purple-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-soft-sm">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-pink-400 to-purple-500 text-white flex items-center justify-center font-bold shrink-0 shadow-soft-colored">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-bold font-heading text-charcoal">Dokumen & Arsip Sertifikat Resmi</h4>
                  <p className="text-xs text-charcoal-muted mt-0.5">
                    Seluruh berkas sertifikat asli dan lisensi kompetensi dapat diakses & diunduh langsung via Google Drive.
                  </p>
                </div>
              </div>
              <a
                href="https://drive.google.com/drive/folders/1qYL11AxABugYj3iY3esZeL40BFC8o1zY?usp=sharing"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-2xl bg-charcoal hover:bg-black text-white text-xs font-bold inline-flex items-center gap-2 transition-all shadow-soft shrink-0 cursor-pointer hover:scale-102 active:scale-98"
              >
                <span>Buka Google Drive</span>
                <ExternalLink className="w-3.5 h-3.5 text-pink-300" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certificatesData.map((cert, idx) => (
                <Reveal key={cert.id} delay={Math.min((idx % 2) * 100, 200)} y={24} className="flex flex-col">
                  <div
                    className="w-full h-full bg-white/90 backdrop-blur-md rounded-3xl p-6 border border-cream-200 shadow-soft hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      {cert.image && (
                        <div className="mb-4 rounded-2xl overflow-hidden border border-cream-200 bg-cream-50 h-40 relative group">
                          <img
                            src={cert.image}
                            alt={cert.title}
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 to-transparent pointer-events-none" />
                        </div>
                      )}

                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-pink-100 to-purple-100 text-purple-700 flex items-center justify-center border border-purple-200/50">
                          <Award className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-cream-100 text-charcoal-muted border border-cream-200">
                          {cert.date}
                        </span>
                      </div>

                      <h3 className="text-base sm:text-lg font-bold font-heading text-charcoal leading-snug">
                        {cert.title}
                      </h3>
                      
                      <div className="flex items-center gap-1.5 text-xs text-charcoal-muted mt-1 font-medium">
                        <Building className="w-3.5 h-3.5 text-pink-500" />
                        <span>{cert.issuer}</span>
                      </div>

                      <p className="mt-3 text-xs text-charcoal-soft leading-relaxed">
                        {cert.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-purple-50 text-purple-700 border border-purple-100">
                          ✓ {cert.category}
                        </span>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-cream-200 flex flex-wrap items-center justify-between gap-2 text-[11px] text-charcoal-muted">
                      {cert.credentialUrl ? (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono hover:text-pink-600 transition-colors underline decoration-dotted"
                          title="Verifikasi kredensial online"
                        >
                          ID: {cert.credentialId}
                        </a>
                      ) : (
                        <span className="font-mono">ID: {cert.credentialId}</span>
                      )}
                      
                      <div className="flex items-center gap-3">
                        <span className="text-emerald-600 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Verified
                        </span>
                        <a
                          href={cert.pdfUrl || cert.credentialUrl || "https://drive.google.com/drive/folders/1qYL11AxABugYj3iY3esZeL40BFC8o1zY?usp=sharing"}
                          target="_blank"
                          rel="noreferrer"
                          className="text-pink-600 hover:text-pink-700 font-bold inline-flex items-center gap-1 transition-colors hover:underline"
                          title="Buka dokumen sertifikat asli"
                        >
                          <span>{cert.pdfUrl ? 'Lihat PDF' : 'Buka Dokumen'}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Project Detail Modal Dialog */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
