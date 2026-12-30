import React from 'react';

const SKILLS = [
  'Splunk Cloud (SPL)',
  'Wazuh SIEM/FIM',
  'MITRE ATT&CK',
  'VirusTotal',
  'AbuseIPDB',
  'Ubuntu Linux',
  'fail2ban & UFW',
  'AWS (VPC/ALB/ASG)',
  'Terraform',
  'Docker',
  'GitHub Actions',
  'Prometheus & Grafana',
];

export default function TechMarquee() {
  const marqueeItems = [...SKILLS, ...SKILLS];

  return (
    <div className="marquee-wrapper" aria-label="Core Engineering Technologies Marquee">
      <div className="marquee-label-bar">
        <span className="marquee-label-mono">// CONTINUOUS SYSTEMS &amp; SECURITY TOOLING</span>
      </div>
      <div className="marquee-track-container">
        <div className="marquee-track">
          {marqueeItems.map((item, index) => (
            <div key={`${item}-${index}`} className="marquee-pill">
              <span className="marquee-pill-dot"></span>
              <span className="marquee-pill-text">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
