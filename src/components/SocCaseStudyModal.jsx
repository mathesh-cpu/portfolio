import React, { useState, useEffect } from 'react';
import {
  CloseIcon,
  GithubIcon,
  ExternalLinkIcon,
  MaximizeIcon,
  FileTextIcon,
  ActivityIcon,
  ShieldCheckIcon,
} from './Icons';

export default function SocCaseStudyModal({ project, onClose }) {
  const [activeTab, setActiveTab] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const slides =
    project?.evidence && project.evidence.length > 0
      ? project.evidence
      : project
        ? [{ num: '01', tabLabel: 'OVERVIEW', src: project.thumbnail, caption: project.title }]
        : [];

  // Reset slide index whenever a different project is opened
  useEffect(() => {
    setActiveTab(0);
    setIsPaused(false);
    setIsFullscreen(false);
  }, [project?.id]);

  // Keyboard navigation & ESC close
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (isFullscreen) {
          e.preventDefault();
          e.stopPropagation();
          setIsFullscreen(false);
          return;
        }
        onClose();
      } else if (e.key === 'ArrowLeft' && slides.length > 1) {
        setActiveTab((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
      } else if (e.key === 'ArrowRight' && slides.length > 1) {
        setActiveTab((prev) => (prev + 1) % slides.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose, isFullscreen, slides.length]);

  // Auto-loop smoothly advances to the next evidence screenshot every 3.5s
  useEffect(() => {
    if (!project || isPaused || isFullscreen || slides.length <= 1) return;

    const timer = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % slides.length);
    }, 3500);

    return () => clearInterval(timer);
  }, [project, isPaused, isFullscreen, slides.length]);

  if (!project) return null;

  const currentSlide = slides[activeTab] || slides[0];

  return (
    <div
      className="case-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} Case Study Modal`}
      onClick={onClose}
    >
      <div className="case-modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Header Bar */}
        <header className="case-modal-header">
          <div className="case-modal-header-meta">
            <span className="case-eyebrow-tag">{project.category}</span>
            <span className="case-tag-divider">//</span>
            <span className="case-tech-label">{project.liveTag}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="case-modal-close-pill"
            aria-label="Close modal (Esc)"
          >
            <span>CLOSE</span>
            <CloseIcon size={14} />
          </button>
        </header>

        {/* Modal Body */}
        <div className="case-modal-body">
          <div className="case-hero-heading-block">
            <h2 className="case-modal-title">{project.title}</h2>
            <p className="case-modal-lead">{project.description}</p>
          </div>

          {/* 1. Evidence Tab Navigation Bar */}
          {slides.length > 1 && (
            <div className="modal-tabs-bar">
              <div className="modal-tabs-list" role="tablist" aria-label="Forensic evidence screenshots">
                {slides.map((slide, idx) => {
                  const isActive = idx === activeTab;
                  return (
                    <button
                      key={slide.src}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`modal-tab-pill ${isActive ? 'active' : ''}`}
                      onClick={() => setActiveTab(idx)}
                    >
                      <span className="tab-idx">[{slide.num}]</span>
                      <span className="tab-label">{slide.tabLabel}</span>
                    </button>
                  );
                })}
              </div>

              <div
                className="modal-autoplay-badge"
                onClick={() => setIsPaused((prev) => !prev)}
                title={isPaused ? 'Click to resume auto-loop (3.5s)' : 'Click to pause auto-loop'}
              >
                <span className={`autoplay-dot ${isPaused ? 'paused' : 'active'}`} />
                <span className="autoplay-text">{isPaused ? 'PAUSED' : 'AUTO-LOOP (3.5s)'}</span>
              </div>
            </div>
          )}

          {/* 2. High-Impact Evidence Image Display Stage (click image or button to zoom) */}
          <div
            className="modal-image-stage"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            aria-label={`Active evidence screenshot: ${currentSlide.caption}`}
            style={{ position: 'relative' }}
          >
            <img
              key={currentSlide.src}
              src={currentSlide.src}
              alt={currentSlide.caption}
              className="modal-stage-active-img"
              onClick={() => setIsFullscreen(true)}
              style={{ objectFit: 'contain', cursor: 'zoom-in' }}
              loading="eager"
            />

            <button
              type="button"
              onClick={() => setIsFullscreen(true)}
              className="modal-fullscreen-btn"
              aria-label="View Full Screen"
              style={{
                position: 'absolute',
                bottom: '1rem',
                right: '1rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.45rem 0.85rem',
                fontSize: '0.75rem',
                fontFamily: 'var(--font-mono)',
                fontWeight: 600,
                color: 'var(--text-high)',
                background: 'rgba(6, 10, 16, 0.88)',
                border: '1px solid rgba(255, 255, 255, 0.16)',
                borderRadius: '9999px',
                cursor: 'pointer',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.45)',
                zIndex: 4,
              }}
            >
              <MaximizeIcon size={13} />
              <span>View Full Screen</span>
            </button>
          </div>

          {/* 3. Dynamic Forensic Caption Bar */}
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
              textAlign: 'center',
              marginTop: '-1.5rem',
              marginBottom: '0.5rem',
              lineHeight: 1.5,
              padding: '0 1rem',
            }}
          >
            <span style={{ color: 'var(--accent-cyan)' }}>[{currentSlide.num}] // </span>
            <span>{currentSlide.caption}</span>
          </div>

          {/* Key Investigation Findings & Metrics Triad */}
          {project.highlights && (
            <div className="narrative-block metrics">
              <div className="narrative-label">
                <ActivityIcon size={14} />
                <span>01 // KEY FINDINGS &amp; IMPACT</span>
              </div>
              <div className="metrics-triad">
                {project.highlights.map((item, idx) => (
                  <div key={idx} className="triad-card">
                    <span className={`triad-val ${idx === 0 ? 'text-cyan' : idx === 1 ? 'text-amber' : 'text-green'}`}>
                      {item.val}
                    </span>
                    <span className="triad-label">{item.label}</span>
                    <p className="triad-sub">{item.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tooling & Telemetry Stack */}
          <div className="narrative-block">
            <div className="narrative-label">
              <ShieldCheckIcon size={14} />
              <span>02 // TOOLS, TELEMETRY &amp; FRAMEWORKS</span>
            </div>
            <div className="showcase-badges-grid" style={{ marginBottom: 0 }}>
              {project.tools.map((tool) => (
                <span key={tool} className="monospace-metric-badge">
                  <span className="badge-marker">[</span>
                  <span>{tool}</span>
                  <span className="badge-marker">]</span>
                </span>
              ))}
            </div>
          </div>

          {/* Footer: GitHub + Dual Resume Links */}
          <div className="case-modal-footer modal-footer-dual">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="case-repo-cta-btn"
            >
              <GithubIcon size={18} />
              <span>View Lab Repository on GitHub &rarr;</span>
              <ExternalLinkIcon size={14} />
            </a>

            <div className="modal-resume-links-row">
              <a
                href="/Matheshwaran_N_SOC_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="modal-resume-link"
              >
                <FileTextIcon size={14} />
                <span>SOC Resume</span>
                <ExternalLinkIcon size={11} />
              </a>
              <a
                href="/Matheshwaran_N_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="modal-resume-link"
              >
                <FileTextIcon size={14} />
                <span>Cloud Resume</span>
                <ExternalLinkIcon size={11} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen Lightbox Overlay (Higher z-index than modal) */}
      {isFullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full-screen evidence image view"
          onClick={() => setIsFullscreen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100005,
            background: 'rgba(5, 5, 8, 0.96)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
            cursor: 'zoom-out',
          }}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsFullscreen(false);
            }}
            aria-label="Close full-screen view (Esc)"
            style={{
              position: 'fixed',
              top: '1.25rem',
              right: '1.5rem',
              zIndex: 100010,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              background: 'rgba(255, 255, 255, 0.12)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              color: '#ffffff',
              borderRadius: '9999px',
              padding: '0.55rem 1rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              fontWeight: 600,
              cursor: 'pointer',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.6)',
            }}
          >
            <CloseIcon size={16} />
            <span>CLOSE (ESC)</span>
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '96vw',
              maxHeight: '90vh',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'default',
            }}
          >
            <img
              src={currentSlide.src}
              alt={currentSlide.caption}
              style={{
                maxWidth: '94vw',
                maxHeight: '84vh',
                width: 'auto',
                height: 'auto',
                objectFit: 'contain',
                borderRadius: '8px',
                boxShadow: '0 25px 60px -12px rgba(0, 0, 0, 0.9), 0 0 40px rgba(34, 211, 238, 0.12)',
              }}
            />
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.85rem',
                color: 'var(--text-secondary)',
                marginTop: '1rem',
                textAlign: 'center',
                maxWidth: '900px',
                lineHeight: 1.5,
              }}
            >
              <span style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>
                [{currentSlide.num}] //{' '}
              </span>
              <span>{currentSlide.caption}</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
