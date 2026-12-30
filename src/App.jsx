import React, { useState, useEffect } from 'react';
import ProgressBar from './components/ProgressBar';
import NavbarMobile from './components/NavbarMobile';
import TopHudBar from './components/TopHudBar';
import UnifiedProfileDock from './components/UnifiedProfileDock';
import TechMarquee from './components/TechMarquee';
import StatsStrip from './components/StatsStrip';
import FloatingSocialRail from './components/FloatingSocialRail';
import HeroOverview from './components/HeroOverview';
import TechStack from './components/TechStack';
import FeaturedProject from './components/FeaturedProject';
import Education from './components/Education';
import Contact from './components/Contact';
import CaseStudyModal from './components/CaseStudyModal';
import TerraformCaseStudyModal from './components/TerraformCaseStudyModal';
import SocCaseStudyModal from './components/SocCaseStudyModal';
import ResumeModal from './components/ResumeModal';
import BackToTop from './components/BackToTop';
import { useScrollReveal } from './hooks/useScrollReveal';
import { useMouseGlow } from './hooks/useMouseGlow';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isCaseStudyOpen, setIsCaseStudyOpen] = useState(false);
  const [isTerraformCaseStudyOpen, setIsTerraformCaseStudyOpen] = useState(false);
  const [activeSocProject, setActiveSocProject] = useState(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isDocked, setIsDocked] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  // Initialize directional scroll-reveal IntersectionObserver
  useScrollReveal();

  // Initialize interactive mouse cursor glow tracker
  useMouseGlow();

  // Monitor scroll for Hero-to-Sidebar Docking morph (desktop >= 1024px only)
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (window.innerWidth < 1024) {
        setIsDocked(false);
        setScrollY(0);
        return;
      }
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const y = window.scrollY;
          setScrollY(y);
          if (y > 150) {
            setIsDocked(true);
          } else if (y < 85) {
            setIsDocked(false);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Section tracking via IntersectionObserver
  useEffect(() => {
    const sectionIds = ['hero', 'overview', 'stack', 'projects', 'education', 'contact'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: 0,
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => {
      sections.forEach((sec) => observer.unobserve(sec));
    };
  }, []);

  return (
    <div className="portfolio-app-root">
      {/* 2px Fixed Top Neon Progress Bar */}
      <ProgressBar />

      {/* Floating Vertical Social Rail on Right Edge */}
      <FloatingSocialRail />

      {/* Mobile Top Navigation Header (<1024px) */}
      <NavbarMobile activeSection={activeSection} />

      <div className="darkmate-layout-wrapper">
        {/* Top HUD Bar: Status Beacon & IST Dynamic Clock */}
        <header className="darkmate-top-hud-bar" id="hero">
          <div className="darkmate-top-hud-container">
            <TopHudBar />
          </div>
        </header>

        {/* Hero Morph Slot: Holds vertical space so profile card has its expansive hero canvas */}
        <div className="hero-morph-slot">
          {/* Unified Morphing Profile Identity (Expansive Hero -> Borderless Left Rail) */}
          <UnifiedProfileDock
            isDocked={isDocked}
            scrollY={scrollY}
            activeSection={activeSection}
          />
        </div>

        {/* Dedicated Main Scrolling Feed Container with explicit left offset when docked */}
        <div className={`main-scrolling-container ${isDocked ? 'is-docked' : ''}`}>
          <div className="main-scrolling-feed-inner">
            {/* Continuous Marquee & 4-Column Glowing Stats Bar */}
            <div className="hero-metrics-strip-wrap reveal-up">
              <TechMarquee />
              <StatsStrip />
            </div>

            {/* Main Editorial Feed */}
            <main className="editorial-main-feed">
              {/* 1. Operational Overview (Cloud & SOC) */}
              <HeroOverview />

              {/* 2. Full Explanatory 4-Pillar Tech Stack */}
              <TechStack />

              {/* 3. Sticky Scroll-Driven Horizontal Project Track (All 5 Projects) */}
              <FeaturedProject
                onOpenCaseStudy={() => setIsCaseStudyOpen(true)}
                onOpenTerraformCaseStudy={() => setIsTerraformCaseStudyOpen(true)}
                onOpenSocProject={(proj) => setActiveSocProject(proj)}
              />

              {/* 4. Academic Background & Certifications */}
              <Education />

              {/* 5. Initiate Contact & Editorial Footer */}
              <Contact />
            </main>
          </div>
        </div>
      </div>

      {/* Floating Back to Top Button (After 300px scroll) */}
      <BackToTop />

      {/* SOC Lab Case Study Modal (Projects 1-3) */}
      <SocCaseStudyModal
        project={activeSocProject}
        onClose={() => setActiveSocProject(null)}
      />

      {/* Project 4 Modal: AWS Terraform CI/CD Pipeline */}
      <TerraformCaseStudyModal
        isOpen={isTerraformCaseStudyOpen}
        onClose={() => setIsTerraformCaseStudyOpen(false)}
      />

      {/* Project 5 Modal: Resilient Cloud Architecture & Backup Lab */}
      <CaseStudyModal
        isOpen={isCaseStudyOpen}
        onClose={() => setIsCaseStudyOpen(false)}
      />

      {/* Executive Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
