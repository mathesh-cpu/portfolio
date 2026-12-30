import React from 'react';
import { CpuIcon, ActivityIcon, ShieldCheckIcon } from './Icons';

export default function HeroOverview() {
  return (
    <section
      id="overview"
      className="editorial-section offset-var-a reveal"
      aria-labelledby="overview-heading"
    >
      <div className="section-eyebrow reveal-left">// 01 &mdash; OPERATIONAL FOCUS</div>

      <h2 id="overview-heading" className="editorial-heading reveal-up">
        Building, Observing &amp; Defending Infrastructure from the Ground Up
      </h2>

      <div className="editorial-lead-container reveal-up">
        <p className="editorial-lead-paragraph">
          As an entry-level Cloud Infrastructure &amp; Security Operations engineer, I believe defending production systems starts with knowing how they are built and operated. Understanding Linux internals, VPC boundaries, container isolation, and automated delivery makes every SIEM query and incident response playbook sharper.
        </p>
        <p className="editorial-sub-paragraph">
          Across five hands-on labs, I have correlated multi-source logs in Splunk Cloud to trace a 4-stage intrusion, hardened Ubuntu endpoints under Wazuh SIEM/FIM against SSH brute-force attacks, forensically triaged spoofed phishing payloads, automated multi-AZ AWS infrastructure with Terraform and GitHub Actions, and verified sub-5-minute PostgreSQL disaster recovery from Amazon S3.
        </p>
      </div>

      {/* Editorial Hairline Stats / Pillars with Directional Reveal */}
      <div className="editorial-pillars-row stagger-group">
        <div className="editorial-pillar-item reveal-right">
          <div className="pillar-metric-tag">
            <ShieldCheckIcon size={14} className="accent-cyan" />
            <span>THREAT HUNTING &amp; TRIAGE</span>
          </div>
          <div className="pillar-big-stat">3 SOC Labs</div>
          <p className="pillar-detail">
            Splunk Cloud SPL correlation, Wazuh SSH/FIM hardening, and RFC 5322 phishing email forensics mapped to MITRE ATT&amp;CK.
          </p>
        </div>

        <div className="editorial-pillar-item reveal-right">
          <div className="pillar-metric-tag">
            <CpuIcon size={14} className="accent-green" />
            <span>IAC &amp; AUTOMATION</span>
          </div>
          <div className="pillar-big-stat">14 AWS Resources</div>
          <p className="pillar-detail">
            Multi-AZ VPC, ALB, ASG, and Security Group chaining deployed via Terraform &amp; GitHub Actions with $0 idle teardown.
          </p>
        </div>

        <div className="editorial-pillar-item reveal-right">
          <div className="pillar-metric-tag">
            <ActivityIcon size={14} className="accent-amber" />
            <span>RESILIENCE &amp; DR</span>
          </div>
          <div className="pillar-big-stat">&lt; 5m Recovery</div>
          <p className="pillar-detail">
            Zero-credential IMDSv2 IAM profiles, Linux swap tuning, and verified automated S3 PostgreSQL backup restorations.
          </p>
        </div>
      </div>
    </section>
  );
}
