import React from 'react';
import TechMarquee from './TechMarquee';
import { ShieldCheckIcon, ActivityIcon, ServerIcon, CloudIcon } from './Icons';

export default function TechStack() {
  const stackCategories = [
    {
      id: 'siem-hunting',
      category: 'SIEM, Log Forensics & Threat Hunting',
      icon: <ActivityIcon size={16} />,
      items: [
        {
          name: 'Splunk Cloud (SPL)',
          meta: 'Ingested and correlated multi-source telemetry to reconstruct multi-stage intrusions, build scheduled High-severity alerts, and author 4-panel SOC dashboards.',
        },
        {
          name: 'Wazuh SIEM / FIM',
          meta: 'Triaged authentication alert spikes, monitored /etc/ssh/sshd_config, /etc/passwd, and /etc/shadow using SHA-256 File Integrity Monitoring.',
        },
        {
          name: 'Log Correlation & MITRE ATT&CK',
          meta: 'Analyzed /var/log/auth.log, Apache access logs, and edge firewall syslog—mapping attacker behavior to T1083, T1190, T1110, T1041, and T1078.',
        },
      ],
    },
    {
      id: 'phishing-osint',
      category: 'Phishing Triage & OSINT Enrichment',
      icon: <ShieldCheckIcon size={16} />,
      items: [
        {
          name: 'RFC 5322 SMTP Header Forensics',
          meta: 'Parsed raw .eml headers via MXToolbox to uncover sender spoofing, PHPMailer relay hops, and SPF, DKIM, and DMARC alignment failures.',
        },
        {
          name: 'Threat Intel & Passive Enrichment',
          meta: 'Investigated malicious attachments, Tor exit node relays, and lookalike domains using VirusTotal (66/68 detections), AbuseIPDB, and urlscan.io.',
        },
        {
          name: 'Chain of Custody & Reporting',
          meta: 'Generated SHA-256SUMS.txt evidence manifests and authored formal Tier-1 SOC Escalation & Containment Tickets for incident handoff.',
        },
      ],
    },
    {
      id: 'hardening',
      category: 'Endpoint & Cloud Security Hardening',
      icon: <ServerIcon size={16} />,
      items: [
        {
          name: 'Ubuntu Linux & OpenSSH Hardening',
          meta: 'Eliminated brute-force exposure by enforcing key-only SSH authentication, disabling password logins, and verifying authorized access paths.',
        },
        {
          name: 'fail2ban & UFW Firewall',
          meta: 'Configured automated intrusion banning policies with fail2ban and strict ingress port filtering using Uncomplicated Firewall (UFW).',
        },
        {
          name: 'AWS IAM, IMDSv2 & VPC Security',
          meta: 'Removed static credentials via IAM Instance Profiles and IMDSv2 tokens; isolated EC2 compute behind least-privilege chained Security Groups.',
        },
      ],
    },
    {
      id: 'cloud-iac',
      category: 'Cloud Infrastructure, Containers & Observability',
      icon: <CloudIcon size={16} />,
      items: [
        {
          name: 'AWS Core & Terraform IaC',
          meta: 'Provisioned multi-AZ VPC, EC2, ALB, ASG, and S3 remote state backends declaratively with automated GitHub Actions CI/CD and $0 idle teardown.',
        },
        {
          name: 'Docker Compose & PostgreSQL',
          meta: 'Containerized multi-tier stacks with persistent volumes, Linux swap tuning, and automated cron-scheduled pg_dump snapshots to Amazon S3.',
        },
        {
          name: 'Prometheus, Grafana, Python & Bash',
          meta: 'Streamed host and container metrics via Node Exporter and cAdvisor into Grafana dashboards, automated with Python and Bash scripting.',
        },
      ],
    },
  ];

  return (
    <section
      id="stack"
      className="editorial-section offset-var-b reveal"
      aria-labelledby="stack-heading"
    >
      <div className="section-eyebrow reveal-left">// 02 &mdash; TECH STACK &amp; CAPABILITIES</div>
      <h2 id="stack-heading" className="editorial-heading reveal-up">
        Security Operations &amp; Cloud Foundations
      </h2>
      <p
        className="editorial-sub-paragraph reveal-up"
        style={{ marginTop: '-1.25rem', marginBottom: '2.5rem', fontSize: '1.05rem', color: 'var(--text-body)' }}
      >
        Full-stack operational coverage across threat detection, incident triage, endpoint hardening, and automated AWS infrastructure.
      </p>

      {/* Infinite Loop CSS Marquee */}
      <div className="reveal-up">
        <TechMarquee />
      </div>

      {/* Full Explanatory 4-Pillar Grid */}
      <div className="editorial-tech-grid stagger-group">
        {stackCategories.map((cat) => (
          <div key={cat.id} className="editorial-tech-card interactive-glow reveal-up">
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
