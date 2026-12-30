import React, { useState } from 'react';
import Typewriter from './Typewriter';
import {
  FileTextIcon,
  ExternalLinkIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
} from './Icons';

const FALLBACK_AVATAR =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'%3E%3Crect width='120' height='120' fill='%23060a10'/%3E%3Ccircle cx='60' cy='45' r='22' fill='%2322d3ee' opacity='0.8'/%3E%3Cpath d='M25 105c0-19.33 15.67-35 35-35s35 15.67 35 35' fill='%2322d3ee' opacity='0.8'/%3E%3C/svg%3E";

export default function UnifiedProfileDock({
  isDocked,
  scrollY = 0,
  activeSection,
}) {
  const [imgSrc, setImgSrc] = useState('/assets/profile.png');

  const handleImageError = () => {
    if (imgSrc === '/assets/profile.png') {
      setImgSrc('/assets/profile.jpg');
    } else {
      setImgSrc(FALLBACK_AVATAR);
    }
  };

  const navItems = [
    { id: 'overview', label: 'OVERVIEW', num: '01', offset: 0 },
    { id: 'stack', label: 'TECH STACK', num: '02', offset: 14 },
    { id: 'projects', label: 'WORK // PROJECTS', num: '03', offset: 4 },
    { id: 'education', label: 'EDUCATION', num: '04', offset: 18 },
    { id: 'contact', label: 'CONTACT', num: '05', offset: 8 },
  ];

  const handleNavClick = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // GPU-accelerated hero-to-sidebar morph transition (desktop >= 1024px only)
  const isMobileViewport = typeof window !== 'undefined' && window.innerWidth < 1024;
  const dynamicTransform = isMobileViewport
    ? undefined
    : isDocked
      ? 'translate3d(0, 0, 0) scale(1)'
      : `translate3d(-50%, ${-Math.min(scrollY, 120)}px, 0) scale(1)`;

  return (
    <aside
      className={`unified-profile-dock ${isDocked ? 'is-docked' : 'at-hero interactive-glow'}`}
      style={dynamicTransform ? { transform: dynamicTransform } : undefined}
      aria-label="Profile Identity & Navigation"
    >
      {/* 1. Header / Avatar Row (Top) */}
      <div className="dock-identity-header">
        <div className="dock-identity-top-row">
          {/* Clean Cutout Portrait with White Contour Outline (hero) -> Circular Thumb (docked) */}
          <div className="dock-avatar-stage">
            <div className="dock-avatar-frame">
              <img
                src={imgSrc}
                alt="Matheshwaran N"
                className="dock-sticker-img"
                onError={handleImageError}
                loading="eager"
              />
              <span className="dock-beacon-status" title="Open to Entry-Level & Freshers" />
            </div>
          </div>

          {/* Text Block (Name, Subtitle & CTAs) */}
          <div className="dock-text-block">
            {/* Monospace Greeting Pill (Expansive hero only) */}
            <div className="dock-greeting-pill-wrap">
              <span className="greeting-pill">
                <span className="greeting-wave" role="img" aria-label="wave">👋</span>
                <span className="greeting-text">Hello I Am</span>
              </span>
            </div>

            {/* Name */}
            <h1 className="dock-author-name">Matheshwaran N</h1>

            {/* Dynamic Typewriter Subtitle (hero) / Compact Subtitle (docked) */}
            <div className="dock-typewriter-row">
              {isDocked ? (
                <span className="dock-compact-subtitle">
                  Cloud Infrastructure &amp; Security Operations
                </span>
              ) : (
                <Typewriter className="dock-typewriter" />
              )}
            </div>

            {/* Full Bio (Expansive hero only) */}
            <p className="dock-short-bio">
              {isDocked
                ? 'Cloud Infrastructure & Security Operations | Splunk, Wazuh, AWS, Terraform'
                : 'Entry-level Cloud Infrastructure & Security Operations Engineer from Madurai / Chennai, India. Hands-on experience in multi-source SIEM threat hunting (Splunk Cloud), Wazuh endpoint hardening, phishing forensics, AWS Terraform IaC, Docker containerization, and automated disaster recovery.'}
            </p>

            {/* Primary CTAs including Dual Resume Links (Expansive hero only) */}
            <div className="dock-ctas-row">
              <a
                href="mailto:matheshwaran1300@gmail.com?subject=Opportunity%20Inquiry%20-%20Cloud%20%26%20SOC%20Engineer"
                className="hero-primary-cta email-cta interactive-glow"
              >
                <span className="btn-icon">✉️</span>
                <span>EMAIL ME</span>
              </a>

              <a
                href="/Matheshwaran_N_SOC_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-secondary-cta resume-cta interactive-glow"
                aria-label="Open SOC Resume PDF"
              >
                <FileTextIcon size={14} />
                <span>SOC RESUME</span>
                <ExternalLinkIcon size={11} style={{ opacity: 0.7 }} />
              </a>

              <a
                href="/Matheshwaran_N_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-secondary-cta resume-cta interactive-glow"
                aria-label="Open Cloud Resume PDF"
              >
                <FileTextIcon size={14} />
                <span>CLOUD RESUME</span>
                <ExternalLinkIcon size={11} style={{ opacity: 0.7 }} />
              </a>
            </div>
          </div>
        </div>

        {/* Status Indicator (Docked State Header — unclipped, borderless) */}
        <div className="dock-status-pill-wrap">
          <span className="dock-status-pill">
            <span className="dock-status-dot" aria-hidden="true" />
            <span>Open to Entry-Level &amp; Freshers</span>
          </span>
        </div>
      </div>

      {/* 2. Middle: Organic Staggered Navigation (01-05) with subtle micro-splash behind ONLY these 5 links */}
      <nav className="dock-nav-anchors" aria-label="Section Navigation">
        <div className="nav-micro-splash" aria-hidden="true" />
        <ul>
          {navItems.map((item) => {
            const isActive =
              activeSection === item.id ||
              (item.id === 'projects' && (activeSection === 'work' || activeSection === 'projects'));
            return (
              <li
                key={item.id}
                className="dock-nav-li"
                style={{ '--stagger-x': `${item.offset}px` }}
              >
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`dock-nav-item ${isActive ? 'active' : ''}`}
                >
                  <span className="dock-nav-idx">{item.num} //</span>
                  <span className="dock-nav-text">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* 3. Bottom: Dual Resume Links + Social Icons (floating directly on #060a10) */}
      <div className="dock-rail-footer">
        <div className="dock-dual-resumes">
          <a
            href="/Matheshwaran_N_SOC_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="dock-resume-btn"
            aria-label="Download SOC Resume PDF"
          >
            <FileTextIcon size={13} />
            <span>SOC Resume</span>
            <ExternalLinkIcon size={11} style={{ opacity: 0.6, marginLeft: 'auto' }} />
          </a>

          <a
            href="/Matheshwaran_N_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="dock-resume-btn"
            aria-label="Download Cloud Resume PDF"
          >
            <FileTextIcon size={13} />
            <span>Cloud Resume</span>
            <ExternalLinkIcon size={11} style={{ opacity: 0.6, marginLeft: 'auto' }} />
          </a>
        </div>

        <div className="dock-social-links" aria-label="Social Links">
          <a
            href="https://github.com/mathesh-cpu"
            target="_blank"
            rel="noopener noreferrer"
            className="dock-social-btn"
            title="GitHub Profile"
            aria-label="GitHub Profile"
          >
            <GithubIcon size={15} />
          </a>
          <a
            href="https://www.linkedin.com/in/mathesh-waran-n-"
            target="_blank"
            rel="noopener noreferrer"
            className="dock-social-btn"
            title="LinkedIn Profile"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon size={15} />
          </a>
          <a
            href="mailto:matheshwaran1300@gmail.com"
            className="dock-social-btn"
            title="Email Matheshwaran"
            aria-label="Email Matheshwaran"
          >
            <MailIcon size={15} />
          </a>
        </div>
      </div>
    </aside>
  );
}
