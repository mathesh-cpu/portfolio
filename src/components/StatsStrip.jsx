import React from 'react';

export default function StatsStrip() {
  const stats = [
    {
      value: '528.88 MB',
      label: 'Exfiltration Traced',
      desc: 'Correlated Apache, firewall, and Linux auth logs in Splunk Cloud to trace outbound TCP 8443 transfer.',
      glowClass: 'glow-cyan',
    },
    {
      value: '66/68',
      label: 'VirusTotal Malware Triaged',
      desc: 'Analyzed spoofed MFA .eml headers and enriched malicious payload MFA_Cert_Updater.exe & Tor exit IOCs.',
      glowClass: 'glow-amber',
    },
    {
      value: '< 5m',
      label: 'S3 Disaster Recovery Drill',
      desc: 'Verified end-to-end PostgreSQL table restoration from automated Amazon S3 backup snapshots.',
      glowClass: 'glow-green',
    },
    {
      value: 'Zero',
      label: 'Hardcoded Secrets',
      desc: 'Secured EC2-to-S3 access exclusively via IAM Instance Profiles and IMDSv2 session tokens.',
      glowClass: 'glow-cyan',
    },
  ];

  return (
    <div className="stats-strip-container reveal-right" aria-label="Key SOC and Cloud Telemetry Stats">
      <div className="stats-strip-grid stagger-group">
        {stats.map((stat, idx) => (
          <div key={idx} className="stat-strip-card interactive-glow reveal-right" style={{ '--stagger-index': idx }}>
            <div className={`stat-number-glow ${stat.glowClass}`}>
              {stat.value}
            </div>
            <div className="stat-label-wrap">
              <span className="stat-main-label">{stat.label}</span>
              <span className="stat-sub-desc">{stat.desc}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
