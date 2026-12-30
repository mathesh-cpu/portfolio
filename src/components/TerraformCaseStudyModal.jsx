import React, { useState, useEffect } from 'react';
import {
  CloseIcon,
  GithubIcon,
  ExternalLinkIcon,
  CpuIcon,
  ActivityIcon,
  TerminalIcon,
  MaximizeIcon,
  FileTextIcon,
} from './Icons';

export const TERRAFORM_MODAL_TABS = [
  {
    index: 0,
    num: '01',
    tabLabel: 'ARCH_VPC',
    title: '01 // SYSTEM ARCHITECTURE & MULTI-AZ VPC',
    caption:
      'System Architecture — Multi-AZ AWS VPC (ap-south-1a/1b), ALB-to-EC2 Security Group chaining, ASG with Dockerized Nginx, S3 remote state, and GitHub Actions CI/CD',
    alt: 'Architecture diagram of the AWS Terraform CI/CD Pipeline showing GitHub Actions, S3 remote state backend, custom VPC across ap-south-1a and ap-south-1b, ALB, Security Group chaining, and Auto Scaling Group running Dockerized Nginx',
    src: '/assets/terraform-cicd/architecture-diagram.png',
  },
  {
    index: 1,
    num: '02',
    tabLabel: 'CI_CD',
    title: '02 // GITHUB ACTIONS TERRAFORM APPLY',
    caption:
      'GitHub Actions Terraform Apply — 14 AWS resources provisioned in 3m 29s with ALB DNS output & manual Destroy workflow',
    alt: 'GitHub Actions workflow log showing successful Terraform Apply creating 14 AWS resources and outputting the ALB DNS name',
    src: '/assets/terraform-cicd/github-actions-deploy.png',
  },
  {
    index: 2,
    num: '03',
    tabLabel: 'ALB_TG',
    title: '03 // ALB TARGET GROUP HEALTH CHECKS',
    caption:
      'ALB Target Group — Both EC2 targets passing health checks across ap-south-1a and ap-south-1b',
    alt: 'AWS Target Group console showing two healthy EC2 instances registered across Availability Zones ap-south-1a and ap-south-1b',
    src: '/assets/terraform-cicd/target-group-healthy.png',
  },
  {
    index: 3,
    num: '04',
    tabLabel: 'AZ_1A',
    title: '04 // MULTI-AZ LIVE VERIFICATION (AZ-1A)',
    caption:
      'Multi-AZ Live Verification (AZ-1a) — Dockerized Nginx served via ALB from ap-south-1a (ip-10-0-1-110)',
    alt: 'Live web application served via AWS Application Load Balancer and Dockerized Nginx from Availability Zone ap-south-1a',
    src: '/assets/terraform-cicd/app-az-a.png',
  },
  {
    index: 4,
    num: '05',
    tabLabel: 'AZ_1B',
    title: '05 // MULTI-AZ LIVE VERIFICATION (AZ-1B)',
    caption:
      'Multi-AZ Live Verification (AZ-1b) — Traffic load-balanced to Dockerized Nginx in ap-south-1b (ip-10-0-2-117)',
    alt: 'Live web application load-balanced across to Availability Zone ap-south-1b via AWS Application Load Balancer',
    src: '/assets/terraform-cicd/app-az-b.png',
  },
  {
    index: 5,
    num: '06',
    tabLabel: 'SEC_GRP',
    title: '06 // LEAST-PRIVILEGE SECURITY GROUP CHAINING',
    caption:
      'Least-Privilege Security Group Chaining — EC2 inbound port 80 restricted exclusively to the ALB Security Group',
    alt: 'AWS EC2 Security Group inbound rules allowing HTTP TCP port 80 traffic only from the Application Load Balancer Security Group',
    src: '/assets/terraform-cicd/ec2-security-group.png',
  },
  {
    index: 6,
    num: '07',
    tabLabel: 'ROLLING',
    title: '07 // ZERO-DOWNTIME ROLLING UPDATE',
    caption:
      'Zero-Downtime Rolling Update — Auto Scaling Group instance_refresh completed with zero rollback',
    alt: 'AWS Auto Scaling Group Instance refresh history showing a successful zero-downtime instance replacement',
    src: '/assets/terraform-cicd/asg-instance-refresh.png',
  },
];

export default function TerraformCaseStudyModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [tabImages, setTabImages] = useState(TERRAFORM_MODAL_TABS.map((t) => t.src));

  // Keyboard navigation & ESC close
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (isFullscreen) {
          e.preventDefault();
          e.stopPropagation();
          setIsFullscreen(false);
          return;
        }
        onClose();
      } else if (e.key === 'ArrowLeft') {
        setActiveTab((prev) => (prev === 0 ? TERRAFORM_MODAL_TABS.length - 1 : prev - 1));
      } else if (e.key === 'ArrowRight') {
        setActiveTab((prev) => (prev + 1) % TERRAFORM_MODAL_TABS.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose, isFullscreen]);

  // Auto-loop smoothly advances to the next tab index every 3.5 seconds when active
  useEffect(() => {
    if (!isOpen || isPaused) return;

    const timer = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % TERRAFORM_MODAL_TABS.length);
    }, 3500);

    return () => clearInterval(timer);
  }, [isOpen, isPaused]);

  if (!isOpen) return null;

  const currentTab = TERRAFORM_MODAL_TABS[activeTab];

  const handleImageError = (index) => {
    setTabImages((prev) => {
      const copy = [...prev];
      // Fallback to first diagram image if individual file fails
      if (copy[index] !== TERRAFORM_MODAL_TABS[0].src) {
        copy[index] = TERRAFORM_MODAL_TABS[0].src;
      }
      return copy;
    });
  };

  const handleTabClick = (idx) => {
    setActiveTab(idx);
  };

  return (
    <div
      className="case-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="AWS Terraform CI/CD Case Study Deep Dive Modal"
      onClick={onClose}
    >
      <div className="case-modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Header Bar */}
        <header className="case-modal-header">
          <div className="case-modal-header-meta">
            <span className="case-eyebrow-tag">PROJECT CASE STUDY // AWS CI/CD PIPELINE</span>
            <span className="case-tag-divider">//</span>
            <span className="case-tech-label">TERRAFORM &bull; GITHUB ACTIONS &bull; MULTI-AZ AWS &bull; DOCKER</span>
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

        {/* Modal Scroll Content */}
        <div className="case-modal-body">
          {/* Headline */}
          <div className="case-hero-heading-block">
            <h2 className="case-modal-title">
              AWS Terraform CI/CD Pipeline
            </h2>
            <p className="case-modal-lead">
              Automated multi-AZ AWS infrastructure and CI/CD delivery pipeline provisioned with Terraform and GitHub Actions, featuring least-privilege Security Group chaining, zero-downtime Auto Scaling rolling updates, and one-click cost-control teardown.
            </p>
          </div>

          {/* 1. Tab Navigation Bar */}
          <div className="modal-tabs-bar">
            <div className="modal-tabs-list" role="tablist" aria-label="Case study architecture slides">
              {TERRAFORM_MODAL_TABS.map((tab, idx) => {
                const isActive = idx === activeTab;
                return (
                  <button
                    key={tab.index}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`modal-tab-pill ${isActive ? 'active' : ''}`}
                    onClick={() => handleTabClick(idx)}
                  >
                    <span className="tab-idx">[{tab.num}]</span>
                    <span className="tab-label">{tab.tabLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Auto-loop Status Indicator */}
            <div
              className="modal-autoplay-badge"
              onClick={() => setIsPaused((prev) => !prev)}
              title={isPaused ? 'Click to resume auto-loop (3.5s)' : 'Click to pause auto-loop'}
            >
              <span className={`autoplay-dot ${isPaused ? 'paused' : 'active'}`} />
              <span className="autoplay-text">{isPaused ? 'PAUSED' : 'AUTO-LOOP (3.5s)'}</span>
            </div>
          </div>

          {/* 2. Dedicated High-Impact Image Display Container (Between Tabs & Text) */}
          <div
            className="modal-image-stage"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            aria-label={`Active slide display: ${currentTab.title}`}
            style={{ position: 'relative' }}
          >
            <img
              key={activeTab}
              src={tabImages[activeTab]}
              alt={currentTab.alt || currentTab.title}
              className="modal-stage-active-img"
              onError={() => handleImageError(activeTab)}
              loading="eager"
              style={{ objectFit: 'contain' }}
            />

            {/* View Full Screen Button */}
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
                background: 'rgba(14, 14, 18, 0.88)',
                border: '1px solid rgba(255, 255, 255, 0.16)',
                borderRadius: '9999px',
                cursor: 'pointer',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.45)',
                transition: 'all 0.2s ease',
                zIndex: 4,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                e.currentTarget.style.borderColor = 'var(--accent-cyan)';
                e.currentTarget.style.color = '#ffffff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(14, 14, 18, 0.88)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.16)';
                e.currentTarget.style.color = 'var(--text-high)';
              }}
            >
              <MaximizeIcon size={13} />
              <span>View Full Screen</span>
            </button>
          </div>

          {/* Dynamic Caption Bar under Image Stage */}
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
              textAlign: 'center',
              marginTop: '-1rem',
              marginBottom: '1.75rem',
              lineHeight: 1.5,
              padding: '0 1rem',
            }}
          >
            <span style={{ color: 'var(--accent-cyan)' }}>[{currentTab.num}] // </span>
            <span>{currentTab.caption}</span>
          </div>

          {/* 3. Deep-Dive Technical Narrative Text Cards */}
          <div className="case-narrative-sections">
            {/* 01 // Multi-AZ Infrastructure as Code */}
            <div className="narrative-block challenge">
              <div className="narrative-label">
                <TerminalIcon size={14} />
                <span>01 // MULTI-AZ INFRASTRUCTURE AS CODE</span>
              </div>
              <h4 className="narrative-heading">Declarative Multi-AZ VPC &amp; S3 Remote State</h4>
              <p className="narrative-text">
                Provisioned a custom, highly available AWS VPC spanning dual Availability Zones (ap-south-1a and ap-south-1b), an Application Load Balancer (ALB), and an Auto Scaling Group (ASG) running Dockerized Nginx application containers. All cloud resources are declared and version-controlled via modular Terraform configurations backed by an Amazon S3 remote state bucket with state locking, ensuring consistent, repeatable, and team-ready infrastructure deployments.
              </p>
            </div>

            {/* 02 // Network Isolation & Rolling Updates */}
            <div className="narrative-block architecture">
              <div className="narrative-label">
                <CpuIcon size={14} />
                <span>02 // NETWORK ISOLATION &amp; ROLLING UPDATES</span>
              </div>
              <h4 className="narrative-heading">Security Group Chaining &amp; Zero-Downtime Rollouts</h4>
              <p className="narrative-text">
                Eliminated direct public internet exposure to backend EC2 compute instances through least-privilege Security Group chaining, restricting inbound HTTP port 80 traffic strictly to the Application Load Balancer. Configured automated zero-downtime <code>instance_refresh</code> rolling deployment policies alongside strict IMDSv2 metadata session tokens, replacing instances seamlessly under health-checked traffic without dropping active connections.
              </p>
            </div>

            {/* 03 // Automated CI/CD & Cost Control */}
            <div className="narrative-block metrics">
              <div className="narrative-label">
                <ActivityIcon size={14} />
                <span>03 // AUTOMATED CI/CD &amp; COST CONTROL</span>
              </div>
              <h4 className="narrative-heading">GitHub Actions Automation &amp; $0 Idle Teardown</h4>
              <div className="metrics-triad">
                <div className="triad-card">
                  <span className="triad-val text-green">14</span>
                  <span className="triad-label">AWS Resources As Code</span>
                  <p className="triad-sub">VPC, Subnets, ALB, ASG, and chained Security Groups.</p>
                </div>
                <div className="triad-card">
                  <span className="triad-val text-cyan">Zero</span>
                  <span className="triad-label">Deployment Downtime</span>
                  <p className="triad-sub">Health-checked instance_refresh rolling update rollout.</p>
                </div>
                <div className="triad-card">
                  <span className="triad-val text-amber">$0</span>
                  <span className="triad-label">Idle Infrastructure Cost</span>
                  <p className="triad-sub">One-click manual workflow_dispatch teardown destroy.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Modal Footer Link */}
          <div className="case-modal-footer modal-footer-dual">
            <a
              href="https://github.com/mathesh-cpu/aws-terraform-cicd-pipeline"
              target="_blank"
              rel="noopener noreferrer"
              className="case-repo-cta-btn"
            >
              <GithubIcon size={18} />
              <span>View Project on GitHub &rarr;</span>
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
          aria-label="Full-screen image view"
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
          {/* High-contrast Top-Right Close Button (X mark) */}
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
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(239, 68, 68, 0.9)';
              e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.12)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.25)';
            }}
          >
            <CloseIcon size={16} />
            <span>CLOSE (ESC)</span>
          </button>

          {/* Fullscreen Image Container */}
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
              src={tabImages[activeTab]}
              alt={currentTab.alt || currentTab.title}
              style={{
                maxWidth: '94vw',
                maxHeight: '84vh',
                width: 'auto',
                height: 'auto',
                objectFit: 'contain',
                borderRadius: '8px',
                boxShadow: '0 25px 60px -12px rgba(0, 0, 0, 0.9), 0 0 40px rgba(56, 189, 248, 0.12)',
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
                [{currentTab.num}] //{' '}
              </span>
              <span>{currentTab.caption || currentTab.title}</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
