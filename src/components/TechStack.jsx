import React from 'react';
import TechMarquee from './TechMarquee';
import { CloudIcon, ServerIcon, ActivityIcon, DatabaseIcon } from './Icons';

export default function TechStack() {
  const stackCategories = [
    {
      id: 'cloud',
      category: 'Cloud & IaC',
      icon: <CloudIcon size={16} />,
      items: [
        {
          name: 'Amazon Web Services (AWS)',
          meta: 'VPC, EC2 compute, Application Load Balancers (ALB), Auto Scaling Groups (ASG), S3, and least-privilege IAM roles.',
        },
        {
          name: 'Google Cloud Platform (GCP)',
          meta: 'Cloud Skills Boost Labs, Associate Cloud Engineer learning path, and practical cloud infrastructure labs.',
        },
        {
          name: 'Terraform',
          meta: 'Infrastructure as Code (IaC) modular provisioning, declarative AWS resources, and S3 remote state locking.',
        },
      ],
    },
    {
      id: 'devops',
      category: 'DevOps & Containers',
      icon: <ServerIcon size={16} />,
      items: [
        {
          name: 'GitHub Actions (CI/CD)',
          meta: 'Automated validation, planning, and deployment workflows with manual workflow_dispatch teardown.',
        },
        {
          name: 'Docker & Docker Compose',
          meta: 'Multi-container application orchestration, custom Dockerfiles, volume persistence, and isolated networks.',
        },
        {
          name: 'Nginx, Git & GitHub',
          meta: 'Reverse proxy routing, containerized web servers, Git branch management, and collaborative version control.',
        },
      ],
    },
    {
      id: 'linux',
      category: 'Linux & Networking',
      icon: <ActivityIcon size={16} />,
      items: [
        {
          name: 'Ubuntu Linux & Bash Scripting',
          meta: 'System administration, shell scripting, Cron automation, SSH security, and process management.',
        },
        {
          name: 'Networking Fundamentals',
          meta: 'TCP/IP, HTTP/HTTPS protocols, DNS resolution, and port routing.',
        },
        {
          name: 'Subnets & Security Groups',
          meta: 'VPC subnets, CIDR architecture, route tables, and least-privilege Security Group chaining.',
        },
      ],
    },
    {
      id: 'databases',
      category: 'Databases & Monitoring',
      icon: <DatabaseIcon size={16} />,
      items: [
        {
          name: 'PostgreSQL',
          meta: 'Containerized database deployments, persistent volume durability, and logical backups with pg_dump.',
        },
        {
          name: 'Prometheus & Node Exporter',
          meta: 'Real-time host and container telemetry streaming CPU, memory pressure, and performance counters.',
        },
        {
          name: 'Grafana',
          meta: 'Visual dashboards, telemetry time-series analysis, and real-time infrastructure observability.',
        },
      ],
    },
  ];

  return (
    <section id="stack" className="editorial-section reveal" aria-labelledby="stack-heading">
      <div className="section-eyebrow reveal-left">// 02 &mdash; CORE FOUNDATIONS &amp; HANDS-ON TOOLING</div>
      <h2 id="stack-heading" className="editorial-heading reveal-up">
        Core Foundations &amp; Hands-on Tooling
      </h2>
      <p className="editorial-sub-paragraph reveal-up" style={{ marginTop: '-1.25rem', marginBottom: '2.5rem', fontSize: '1.05rem', color: 'var(--text-body)' }}>
        Practical lab implementations, containerized deployments, and cloud platform fundamentals.
      </p>

      {/* Infinite Loop CSS Marquee */}
      <div className="reveal-up">
        <TechMarquee />
      </div>

      {/* Categorized Technical Breakdown */}
      <div className="editorial-tech-grid stagger-group">
        {stackCategories.map((cat) => (
          <div key={cat.id} className="editorial-tech-card reveal-up">
            <div className="tech-category-header">
              <span className="tech-category-icon">{cat.icon}</span>
              <h3 className="tech-category-title">{cat.category}</h3>
            </div>

            <ul className="tech-item-list">
              {cat.items.map((item) => (
                <li key={item.name} className="tech-list-row">
                  <span className="tech-row-name">{item.name}</span>
                  <span className="tech-row-meta">{item.meta}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
