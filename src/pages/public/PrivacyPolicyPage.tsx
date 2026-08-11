import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Lock, Eye, FileText, Printer, ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';
import { SEOHead } from '../../components/common/SEOHead';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { trackPageView } from '../../utils/analytics';

export default function PrivacyPolicyPage() {
  useEffect(() => {
    trackPageView('/privacy-policy', 'Privacy Policy & Data Protection | EduFlow LMS');
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] animate-fade-in">
      {/* Dynamic SEO Meta */}
      <SEOHead
        title="Privacy Policy & Student Data Protection"
        description="Comprehensive privacy disclosures, FERPA & GDPR compliance, AES-256 encryption standards, and student data protection policies at EduFlow LMS."
        canonical="https://lms.prashantkumar7906.workers.dev/privacy-policy"
      />

      {/* Header */}
      <header className="sticky top-0 z-30 w-full backdrop-blur-md bg-[var(--bg-surface)]/90 border-b border-[var(--border)] px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link to="/login" className="flex items-center gap-2 text-sm font-bold text-white hover:text-[var(--accent-green)] transition-colors">
            <ArrowLeft size={16} />
            <span>Return to Login Portal</span>
          </Link>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="btn btn-secondary btn-sm text-xs flex items-center gap-1.5"
            >
              <Printer size={13} />
              <span>Print / Save PDF</span>
            </button>
            <Link to="/login" className="btn btn-primary btn-sm text-xs">
              Portal Sign In
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content Layout */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Breadcrumbs items={[{ label: 'Privacy Policy (PP)', path: '/privacy-policy' }]} />

        {/* Hero Title Header */}
        <div className="mb-12 border-b border-[var(--border)] pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-green)]/15 border border-[var(--accent-green)]/30 text-xs font-bold text-[var(--accent-green)] mb-4">
            <ShieldCheck size={14} />
            Institutional Compliance & FERPA Disclosures
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-4">
            EduFlow Privacy & Data Protection Policy
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl leading-relaxed">
            Effective Date: August 10, 2026 · Last Audited: Academic Term Fall 2026. This document explains how EduFlow LMS collects, encrypts, and protects academic records, telemetric assessments, and student personal data.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Table of Contents Sticky Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] space-y-3 text-xs">
              <h3 className="font-bold text-white text-xs uppercase tracking-wider mb-2">Sections</h3>
              <a href="#ferpa" className="block text-[var(--text-secondary)] hover:text-[var(--accent-green)] transition-colors">1. FERPA & Academic Data Rights</a>
              <a href="#gdpr" className="block text-[var(--text-secondary)] hover:text-[var(--accent-green)] transition-colors">2. GDPR & International Privacy</a>
              <a href="#collection" className="block text-[var(--text-secondary)] hover:text-[var(--accent-green)] transition-colors">3. Information We Collect</a>
              <a href="#encryption" className="block text-[var(--text-secondary)] hover:text-[var(--accent-green)] transition-colors">4. AES-256 Encryption & Security</a>
              <a href="#ai-ethics" className="block text-[var(--text-secondary)] hover:text-[var(--accent-green)] transition-colors">5. AI Assessment & Code Telemetry</a>
              <a href="#cookies" className="block text-[var(--text-secondary)] hover:text-[var(--accent-green)] transition-colors">6. Cookies & Telemetry Logs</a>
              <a href="#retention" className="block text-[var(--text-secondary)] hover:text-[var(--accent-green)] transition-colors">7. Data Retention & Erasure</a>
              <a href="#contact" className="block text-[var(--text-secondary)] hover:text-[var(--accent-green)] transition-colors">8. Data Protection Officer Contact</a>
            </div>
          </aside>

          {/* Policy Text Articles */}
          <article className="lg:col-span-8 space-y-10 text-sm text-[var(--text-secondary)] leading-relaxed">
            
            {/* Section 1: FERPA */}
            <section id="ferpa" className="p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border)] space-y-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="text-[var(--accent-green)] font-mono">01.</span>
                FERPA & Student Educational Rights
              </h2>
              <p>
                EduFlow complies fully with the <strong>Family Educational Rights and Privacy Act (FERPA) (34 CFR Part 99)</strong>. As a "School Official" with legitimate educational interests, EduFlow maintains student education records solely for instructional delivery, grading assessments, and administrative analytics.
              </p>
              <div className="p-4 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] text-xs text-white space-y-1.5">
                <div className="flex items-center gap-2 text-[var(--accent-green)] font-bold">
                  <CheckCircle2 size={14} /> Zero Data Selling Guarantee
                </div>
                <p className="text-[var(--text-secondary)]">
                  EduFlow never sells, rents, or monetizes student records, exam submissions, or identifying telemetry to third-party ad networks.
                </p>
              </div>
            </section>

            {/* Section 2: GDPR */}
            <section id="gdpr" className="p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border)] space-y-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="text-[var(--accent-blue)] font-mono">02.</span>
                GDPR & Global Privacy Standards
              </h2>
              <p>
                For learners in the European Economic Area (EEA) and United Kingdom, EduFlow processes data under Article 6(1)(b) of the <strong>General Data Protection Regulation (GDPR)</strong>. You have the right to access, rectify, restrict processing, and request portability of your educational records.
              </p>
            </section>

            {/* Section 3: Information We Collect */}
            <section id="collection" className="p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border)] space-y-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="text-[var(--accent-purple)] font-mono">03.</span>
                Information We Collect
              </h2>
              <ul className="list-disc list-inside space-y-2 pl-2">
                <li><strong className="text-white">Account Identification:</strong> Full name, institutional email address, student ID, enrolled courses.</li>
                <li><strong className="text-white">Assessment Telemetry:</strong> Code submissions, quiz responses, time-to-completion, rubric scores.</li>
                <li><strong className="text-white">Mentor Interactivity:</strong> Chat inquiries sent under the 15-minute response SLA, feedback annotations.</li>
                <li><strong className="text-white">System Diagnostics:</strong> Browser user-agent, IP address (hashed), session timestamps.</li>
              </ul>
            </section>

            {/* Section 4: AES-256 Encryption */}
            <section id="encryption" className="p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border)] space-y-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="text-[var(--accent-orange)] font-mono">04.</span>
                AES-256 Encryption & Security Architecture
              </h2>
              <p>
                All student records are encrypted at rest using <strong>AES-256 bit encryption</strong> and in transit with <strong>TLS 1.3</strong>. Backups are cryptographically secured across multi-region data centers with SOC 2 Type II attestation.
              </p>
            </section>

            {/* Section 5: AI Ethics */}
            <section id="ai-ethics" className="p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border)] space-y-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="text-[var(--accent-green)] font-mono">05.</span>
                AI Assessment & Code Telemetry
              </h2>
              <p>
                Our AI-driven automated grading engines evaluate code syntax and rubric benchmarks locally within isolated sandbox containers. Student code submissions are <em>never</em> used to train public foundation models without explicit institutional consent.
              </p>
            </section>

            {/* Section 6: Cookies */}
            <section id="cookies" className="p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border)] space-y-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="text-[var(--accent-blue)] font-mono">06.</span>
                Cookies & Telemetry Logs
              </h2>
              <p>
                We use strictly essential session cookies to maintain authenticated login states, CSRF prevention tokens, and anonymous performance metrics via Google Analytics 4 (GA4).
              </p>
            </section>

            {/* Section 7: Retention */}
            <section id="retention" className="p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border)] space-y-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="text-[var(--accent-purple)] font-mono">07.</span>
                Data Retention & Right to Erasure
              </h2>
              <p>
                Students may request full export or permanent deletion of their account records upon course completion by contacting their institutional administrator or our Data Protection Officer.
              </p>
            </section>

            {/* Section 8: Contact */}
            <section id="contact" className="p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border)] space-y-4">
              <h2 className="text-xl font-bold text-white">08. Data Protection Officer (DPO) Contact</h2>
              <p>
                For privacy inquiries, FERPA record access requests, or security audits, contact our compliance team:
              </p>
              <div className="font-mono text-xs text-white space-y-1">
                <div>Email: <a href="mailto:privacy@eduflow-lms.com" className="text-[var(--accent-green)] underline">privacy@eduflow-lms.com</a></div>
                <div>Address: 548 Market St, Suite 34000, San Francisco, CA 94104</div>
                <div>Attn: Global Privacy and Regulatory Affairs</div>
              </div>
            </section>

          </article>

        </div>

      </div>

      {/* Footer */}
      <footer className="w-full border-t border-[var(--border)] py-8 text-center text-xs text-[var(--text-muted)] bg-[var(--bg-surface)]">
        © 2026 EduFlow LMS Technologies Inc. · All Rights Reserved.
      </footer>
    </div>
  );
}
