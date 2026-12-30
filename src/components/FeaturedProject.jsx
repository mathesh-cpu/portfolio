import React, { useRef, useState, useEffect, useLayoutEffect } from 'react';
import {
  GithubIcon,
  ExternalLinkIcon,
} from './Icons';

export const SOC_PROJECTS = [
  {
    id: 'inc-2026-002',
    num: '01',
    category: 'SOC // SIEM THREAT HUNTING',
    liveTag: 'INC-2026-002',
    title: 'Multi-Source SIEM Threat Hunting & SOC Dashboard (INC-2026-002)',
    thumbnail: '/assets/soc-siem-hunting/soc-siem-hunting.png',
    tools: ['Splunk Cloud (SPL)', 'Apache & Firewall Logs', 'Linux Auth Logs', 'MITRE ATT&CK'],
    description:
      'Ingested and correlated multi-source web, edge firewall, and Linux authentication telemetry in Splunk Cloud to reconstruct a 4-stage intrusion from 185.220.101.42—uncovering Nikto directory enumeration and sqlmap SQL injection (HTTP 200, 18,420 bytes) leading to 528.88 MB of unauthorized outbound data exfiltration over TCP 8443. Engineered a scheduled High-severity detection alert (>100 MB outbound threshold) and a 4-panel SOC monitoring dashboard mapped to MITRE ATT&CK (T1083, T1190, T1110, T1041).',
    highlights: [
      { val: '528.88 MB', label: 'Exfiltration Traced', sub: 'Outbound transfer over TCP 8443 correlated across 3 log sources.' },
      { val: '4 Stages', label: 'Kill Chain Mapped', sub: 'Nikto, sqlmap (HTTP 200), SSH attempts, and C2 egress.' },
      { val: 'T1041', label: 'MITRE ATT&CK', sub: 'Scheduled >100 MB High-severity alert & 4-panel dashboard.' },
    ],
    evidence: [
      {
        num: '01',
        tabLabel: 'INGESTION',
        src: '/assets/soc-siem-hunting/01-splunk-multi-source-ingestion.png',
        caption: 'Multi-source log ingestion across Apache web, edge firewall syslog, and Linux auth telemetry in Splunk Cloud',
      },
      {
        num: '02',
        tabLabel: 'SQLI_HUNT',
        src: '/assets/soc-siem-hunting/02-web-sqli-decoded-hunt.png',
        caption: 'SPL hunt uncovering Nikto enumeration and URL-decoded sqlmap SQL injection payloads (HTTP 200, 18,420 bytes)',
      },
      {
        num: '03',
        tabLabel: 'EXFIL_HUNT',
        src: '/assets/soc-siem-hunting/03-firewall-exfiltration-hunt.png',
        caption: 'Edge firewall egress analysis isolating 528.88 MB outbound data exfiltration over TCP port 8443',
      },
      {
        num: '04',
        tabLabel: 'TIMELINE',
        src: '/assets/soc-siem-hunting/04-correlated-attack-timeline.png',
        caption: 'Correlated 4-stage intrusion kill-chain timeline originating from external IP 185.220.101.42',
      },
      {
        num: '05',
        tabLabel: 'ALERT_RULE',
        src: '/assets/soc-siem-hunting/05-splunk-detection-alert.png',
        caption: 'Scheduled High-severity Splunk detection alert configured for >100 MB outbound exfiltration anomalies',
      },
      {
        num: '06',
        tabLabel: 'DASHBOARD',
        src: '/assets/soc-siem-hunting/06-splunk-soc-dashboard.png',
        caption: '4-panel SOC monitoring dashboard mapped to MITRE ATT&CK (T1083, T1190, T1110, T1041)',
      },
    ],
    github: 'https://github.com/mathesh-cpu/soc-lab-inc-2026-002',
    modalType: 'soc',
  },
  {
    id: 'inc-2026-001',
    num: '02',
    category: 'SOC // ENDPOINT & INCIDENT RESPONSE',
    liveTag: 'INC-2026-001',
    title: 'Linux SSH Brute-Force Triage & Endpoint Hardening (INC-2026-001)',
    thumbnail: '/assets/soc-ssh-hardening/soc-ssh-hardening.png',
    tools: ['Wazuh SIEM & FIM', 'Ubuntu Linux', 'OpenSSH', 'fail2ban', 'UFW'],
    description:
      'Investigated a Wazuh authentication alert spike in /var/log/auth.log, isolating 11 failed SSH login attempts (22 events) within 38 seconds targeting privileged accounts (admin, oracle, deploy, testuser) while verifying zero unauthorized password logins (Accepted publickey only). Hardened the Ubuntu endpoint with key-only SSH authentication, fail2ban auto-banning, UFW ingress filtering, and SHA-256 File Integrity Monitoring (FIM) across /etc/ssh/sshd_config, /etc/passwd, and /etc/shadow with a SHA256SUMS.txt chain-of-custody manifest (T1110, T1078).',
    highlights: [
      { val: '11 / 38s', label: 'SSH Brute-Force Burst', sub: '22 auth events isolated targeting privileged accounts.' },
      { val: 'Zero', label: 'Unauthorized Logins', sub: 'Verified Accepted publickey authentication only.' },
      { val: 'SHA-256', label: 'FIM & Custody', sub: 'sshd_config, passwd, shadow monitored + SHA256SUMS.txt.' },
    ],
    evidence: [
      {
        num: '01',
        tabLabel: 'CIS_BASE',
        src: '/assets/soc-ssh-hardening/01-wazuh-cis-baseline-score.png',
        caption: 'Wazuh SCA / CIS benchmark baseline security posture assessment on the Ubuntu endpoint',
      },
      {
        num: '02',
        tabLabel: 'ALERT_SPIKE',
        src: '/assets/soc-ssh-hardening/02-wazuh-bruteforce-alert-spike.png',
        caption: 'Wazuh SIEM authentication alert spike highlighting concentrated SSH brute-force activity',
      },
      {
        num: '03',
        tabLabel: 'SIEM_TABLE',
        src: '/assets/soc-ssh-hardening/03-wazuh-siem-findings-table.png',
        caption: 'Wazuh SIEM alert findings table isolating 11 failed SSH login attempts (22 events) in 38 seconds',
      },
      {
        num: '04',
        tabLabel: 'AUTH_LOG',
        src: '/assets/soc-ssh-hardening/04-raw-auth-log-bruteforce.png',
        caption: 'Raw /var/log/auth.log forensic verification targeting admin, oracle, deploy, and testuser',
      },
      {
        num: '05',
        tabLabel: 'FIM_SHA256',
        src: '/assets/soc-ssh-hardening/05-accepted-logins-and-fim-sha256.png',
        caption: 'Verification of zero unauthorized password logins (publickey only) and SHA-256 File Integrity Monitoring (FIM) manifest',
      },
      {
        num: '06',
        tabLabel: 'FAIL2BAN',
        src: '/assets/soc-ssh-hardening/06-fail2ban-automated-ip-ban.png',
        caption: 'Active fail2ban sshd jail and UFW ingress rules automatically banning the attacking source IP',
      },
    ],
    github: 'https://github.com/mathesh-cpu/soc-lab-inc-2026-001',
    modalType: 'soc',
  },
  {
    id: 'inc-2026-003',
    num: '03',
    category: 'SOC // EMAIL FORENSICS & OSINT',
    liveTag: 'INC-2026-003',
    title: 'Phishing Email Forensics & OSINT Investigation (INC-2026-003)',
    thumbnail: '/assets/soc-phishing-forensics/soc-phishing-forensics.png',
    tools: ['MXToolbox', 'VirusTotal', 'AbuseIPDB', 'urlscan.io', 'RFC 5322 Headers'],
    description:
      'Triaged a spoofed corporate MFA alert (.eml) and uncovered SPF, DKIM, and DMARC alignment failures alongside an external relay origin (185.220.101.34 via PHPMailer 6.8.0) using MXToolbox header forensics. Enriched extracted IOCs passively across AbuseIPDB (Tor exit node), VirusTotal (66/68 vendor detections for attachment MFA_Cert_Updater.exe), and urlscan.io (0 prior scans on lookalike domain mail-auth-reset.net), authoring a formal Tier-1 SOC Escalation & Containment Ticket (T1566.001, T1566.002, T1036.005).',
    highlights: [
      { val: '66/68', label: 'VirusTotal Detections', sub: 'Malicious attachment MFA_Cert_Updater.exe flagged.' },
      { val: 'FAIL x3', label: 'SPF / DKIM / DMARC', sub: 'External relay 185.220.101.34 (Tor exit node).' },
      { val: 'T1566', label: 'Tier-1 Escalation', sub: 'Enriched mail-auth-reset.net & authored containment ticket.' },
    ],
    evidence: [
      {
        num: '01a',
        tabLabel: 'SMTP_RELAY',
        src: '/assets/soc-phishing-forensics/01a-mxtoolbox-delivery-relay.png',
        caption: 'MXToolbox SMTP delivery path analysis tracing external relay origin 185.220.101.34 (PHPMailer 6.8.0)',
      },
      {
        num: '01b',
        tabLabel: 'SPF_DMARC',
        src: '/assets/soc-phishing-forensics/01b-mxtoolbox-headers-parsed.png',
        caption: 'SPF, DKIM, and DMARC authentication alignment failure findings in MXToolbox',
      },
      {
        num: '01c',
        tabLabel: 'RFC5322',
        src: '/assets/soc-phishing-forensics/01c-mxtoolbox-headers-parsed.png',
        caption: 'Parsed RFC 5322 email headers showing Return-Path and Reply-To spoofing indicators',
      },
      {
        num: '02a',
        tabLabel: 'ABUSE_SUM',
        src: '/assets/soc-phishing-forensics/02a-abuseipdb-summary.png',
        caption: 'AbuseIPDB reputation summary confirming 185.220.101.34 as a high-confidence Tor exit node',
      },
      {
        num: '02b',
        tabLabel: 'ABUSE_LOG',
        src: '/assets/soc-phishing-forensics/02b-abuseipdb-summary.png',
        caption: 'AbuseIPDB historical abuse report breakdown for the originating relay IP',
      },
      {
        num: '03',
        tabLabel: 'VIRUSTOTAL',
        src: '/assets/soc-phishing-forensics/03-virustotal-hash-detection.png',
        caption: 'VirusTotal passive SHA-256 hash enrichment showing 66/68 security vendor detections for MFA_Cert_Updater.exe',
      },
      {
        num: '04',
        tabLabel: 'URLSCAN',
        src: '/assets/soc-phishing-forensics/04-urlscan-domain-lookup.png',
        caption: 'urlscan.io passive lookup confirming 0 prior scans on newly registered lookalike domain mail-auth-reset.net',
      },
    ],
    github: 'https://github.com/mathesh-cpu/soc-lab-inc-2026-003',
    modalType: 'soc',
  },
];

const ALL_PROJECTS = [
  ...SOC_PROJECTS,
  {
    id: 'terraform-cicd',
    num: '04',
    category: 'HANDS-ON CLOUD PROJECT',
    liveTag: 'VERIFIED ARCHITECTURE',
    title: 'AWS Terraform CI/CD Pipeline',
    thumbnail: '/assets/terraform-cicd/thumbnail.png',
    fallbackThumb: '/assets/terraform-cicd/architecture-diagram.png',
    tools: ['Terraform', 'AWS (VPC, ALB, ASG, EC2, S3)', 'Docker', 'Nginx', 'GitHub Actions', 'CI/CD', 'IaC'],
    description:
      'Automated multi-AZ AWS infrastructure and CI/CD delivery pipeline provisioned with Terraform and GitHub Actions, featuring least-privilege Security Group chaining, zero-downtime Auto Scaling rolling updates, and one-click cost-control teardown.',
    github: 'https://github.com/mathesh-cpu/aws-terraform-cicd-pipeline',
    ctaLabel: 'Explore Deep Dive & Architecture',
    modalType: 'terraform',
  },
  {
    id: 'resilient-cloud-backup',
    num: '05',
    category: 'HANDS-ON CLOUD PROJECT',
    liveTag: 'VERIFIED ARCHITECTURE',
    title: 'Resilient Cloud Infrastructure & Automated Disaster Recovery',
    thumbnail: '/assets/project-thumb.png',
    fallbackThumb: '/assets/grafana-dashboard.png',
    tools: ['AWS EC2', 'Docker Compose', 'PostgreSQL', 'Amazon S3', 'Prometheus / Grafana', 'Bash Automation'],
    description:
      'A production-mode lab deploying containerized applications on AWS EC2, tuning Linux virtual memory, enforcing IAM role security, and establishing automated S3 database backup pipelines.',
    github: 'https://github.com/mathesh-cpu/aws-resilient-cloud-architecture',
    ctaLabel: 'Explore Deep Dive & Telemetry',
    modalType: 'cloud',
  },
];

export default function FeaturedProject({
  onOpenCaseStudy,
  onOpenTerraformCaseStudy,
  onOpenSocProject,
}) {
  const wrapperRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  // Track viewport size to enable sticky horizontal scroll only on desktop (>=768px)
  useEffect(() => {
    const onResize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    window.addEventListener('resize', onResize, { passive: true });
    onResize();
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Exact 1:1 dynamic scroll height & smooth vertical-to-horizontal driver (Desktop >= 768px)
  useLayoutEffect(() => {
    const wrapperEl = wrapperRef.current;
    const viewportEl = viewportRef.current;
    const trackEl = trackRef.current;
    if (!wrapperEl || !viewportEl || !trackEl) return;

    if (!isDesktop) {
      wrapperEl.style.height = 'auto';
      trackEl.style.transform = 'none';
      setProgress(0);
      return;
    }

    let maxTranslate = 0;
    let rafId = null;

    const applyScrollTransform = () => {
      const rect = wrapperEl.getBoundingClientRect();
      const scrollable = Math.max(0, rect.height - window.innerHeight);
      const scrolled = Math.min(Math.max(-rect.top, 0), scrollable);
      const nextProgress = scrollable > 0 ? scrolled / scrollable : 0;
      trackEl.style.transform = `translate3d(${-nextProgress * maxTranslate}px, 0, 0)`;
      setProgress(nextProgress);
    };

    const measureAndSync = () => {
      maxTranslate = Math.max(0, trackEl.scrollWidth - viewportEl.clientWidth);
      wrapperEl.style.height = `${window.innerHeight + maxTranslate}px`;
      applyScrollTransform();
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        applyScrollTransform();
        rafId = null;
      });
    };

    // Initial measurement
    measureAndSync();

    // Observe size changes (fonts, images, dynamic layout shifts)
    let resizeObserver = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        measureAndSync();
      });
      resizeObserver.observe(trackEl);
      resizeObserver.observe(viewportEl);
    }

    // Re-measure when any card thumbnail finishes loading
    const imgs = trackEl.querySelectorAll('img');
    const onImgLoad = () => measureAndSync();
    imgs.forEach((img) => {
      if (!img.complete) {
        img.addEventListener('load', onImgLoad);
        img.addEventListener('error', onImgLoad);
      }
    });

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', measureAndSync, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', measureAndSync);
      if (resizeObserver) resizeObserver.disconnect();
      imgs.forEach((img) => {
        img.removeEventListener('load', onImgLoad);
        img.removeEventListener('error', onImgLoad);
      });
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [isDesktop]);

  const handleCardOpen = (project) => {
    if (project.modalType === 'soc') {
      onOpenSocProject(project);
    } else if (project.modalType === 'terraform') {
      onOpenTerraformCaseStudy();
    } else {
      onOpenCaseStudy();
    }
  };

  const activeIndex = Math.min(ALL_PROJECTS.length, Math.floor(progress * ALL_PROJECTS.length) + 1);

  return (
    <section
      id="projects"
      ref={wrapperRef}
      className="projects-sticky-outer"
      aria-labelledby="projects-heading"
    >
      <span id="work" className="section-anchor-offset" aria-hidden="true" />

      <div ref={viewportRef} className="projects-sticky-inner">
        {/* Sticky Header with Scroll Progress Indicator */}
        <div className="projects-sticky-header">
          <div>
            <div className="section-eyebrow">// 03 &mdash; WORK // PROJECTS</div>
            <h2 id="projects-heading" className="editorial-heading projects-sticky-title">
              Security Operations &amp; Cloud Labs
            </h2>
          </div>

          <div className="projects-progress-hud" aria-hidden="true">
            <span className="projects-progress-count">
              0{activeIndex} / 0{ALL_PROJECTS.length}
            </span>
            <div className="projects-progress-track">
              <div
                className="projects-progress-fill"
                style={{ width: `${Math.max(progress * 100, 12)}%` }}
              />
            </div>
            <span className="projects-scroll-hint">Scroll &rarr;</span>
          </div>
        </div>

        {/* Horizontal Translating Track of All 5 Full-Detail Project Cards */}
        <div ref={trackRef} className="projects-scroll-track">
          {ALL_PROJECTS.map((project, idx) => (
            <article
              key={project.id}
              className="editorial-showcase-card sticky-project-card interactive-glow"
              onClick={() => handleCardOpen(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCardOpen(project);
                }
              }}
              aria-label={`Explore ${project.title} Case Study`}
            >
              {/* Cover Thumbnail Frame */}
              <div className="showcase-cover-frame sticky-cover-frame">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="showcase-cover-img"
                  onError={(e) => {
                    if (project.fallbackThumb && e.currentTarget.src !== window.location.origin + project.fallbackThumb) {
                      e.currentTarget.src = project.fallbackThumb;
                    }
                  }}
                  loading={idx < 2 ? 'eager' : 'lazy'}
                />
                <div className="showcase-cover-gradient" aria-hidden="true" />
                <div className="showcase-cover-meta">
                  <span className="showcase-category-badge">{project.category}</span>
                  <span className="showcase-live-tag">{project.liveTag}</span>
                </div>
              </div>

              {/* Rich Card Content Body */}
              <div className="showcase-body sticky-showcase-body">
                <h3 className="showcase-title sticky-card-title">
                  {project.title}
                </h3>

                <p className="showcase-narrative sticky-card-desc">
                  {project.description}
                </p>

                {/* Engineering / SOC Tool Stack Badges */}
                <div className="showcase-badges-grid sticky-card-badges">
                  {project.tools.map((tool) => (
                    <span key={tool} className="monospace-metric-badge sticky-tool-badge">
                      <span className="badge-marker">[</span>
                      <span>{tool}</span>
                      <span className="badge-marker">]</span>
                    </span>
                  ))}
                </div>

                {/* Card Footer: Single Minimal GitHub Repo Pill */}
                <div className="showcase-actions-row sticky-card-actions">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="showcase-ghost-btn sticky-github-pill"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <GithubIcon size={14} />
                    <span>GitHub Repo</span>
                    <ExternalLinkIcon size={11} style={{ opacity: 0.65 }} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
