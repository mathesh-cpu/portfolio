import React from 'react';

const SKILLS = [
  'Terraform (IaC)',
  'AWS (VPC/ALB/ASG)',
  'GitHub Actions CI/CD',
  'Docker & Compose',
  'Nginx',
  'Ubuntu Linux',
  'Bash Automation',
  'PostgreSQL',
  'Prometheus & Grafana',
  'Node Exporter',
  'Disaster Recovery',
];

export default function TechMarquee() {
  // Duplicate skills list to ensure seamless infinite looping
  const marqueeItems = [...SKILLS, ...SKILLS];

  return (
    <div className="marquee-wrapper" aria-label="Core Engineering Technologies Marquee">
      <div className="marquee-label-bar">
        <span className="marquee-label-mono">// CONTINUOUS SYSTEMS & TOOLING PIPELINE</span>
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
