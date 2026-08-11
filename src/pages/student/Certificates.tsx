import React from 'react';
import { Award, Download, Eye, Lock, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { CERTIFICATES } from '../../data/mockData';

export default function StudentCertificates() {
  return (
    <div className="animate-fade-in flex flex-col gap-6 w-full max-w-7xl mx-auto pb-10">
      {/* ── Header ─────────────────────────────────────────────────── */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-display" style={{ color: 'var(--text-primary)' }}>Accredited Certificates</h1>
          <p className="text-subhead" style={{ marginTop: 2 }}>
            Verifiable academic credentials and proof of course completion.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="badge badge-green flex items-center gap-1.5">
            <ShieldCheck size={14} /> SHA-256 Verified
          </span>
        </div>
      </header>

      {/* ── Certificates Grid ──────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {CERTIFICATES.map((cert) => (
          <div
            key={cert.id}
            className="card p-6 flex flex-col justify-between"
            style={{
              borderColor: !cert.locked ? 'rgba(57,168,65,0.35)' : 'var(--border)',
              background: !cert.locked 
                ? 'linear-gradient(135deg, rgba(57,168,65,0.06) 0%, var(--bg-surface) 100%)'
                : 'var(--bg-surface)',
            }}
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="badge badge-grey font-mono">{cert.courseCode}</span>
                {!cert.locked ? (
                  <span className="badge badge-green">Earned & Verified</span>
                ) : (
                  <span className="badge badge-grey flex items-center gap-1">
                    <Lock size={11} /> Locked ({cert.progress}%)
                  </span>
                )}
              </div>

              <div className="flex items-start gap-4 mb-4">
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 'var(--radius-md)',
                    background: !cert.locked ? 'rgba(57,168,65,0.15)' : 'var(--bg-elevated)',
                    border: !cert.locked ? '1px solid var(--accent-green)' : '1px solid var(--border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Award size={24} color={!cert.locked ? 'var(--accent-green)' : 'var(--text-muted)'} />
                </div>
                <div>
                  <h3 className="text-title" style={{ fontSize: '1.1875rem', marginBottom: 2 }}>{cert.course}</h3>
                  <div className="text-caption" style={{ color: 'var(--text-muted)' }}>
                    Certificate ID: <span style={{ fontFamily: 'monospace', color: 'var(--text-secondary)' }}>{cert.id.toUpperCase()}</span>
                  </div>
                </div>
              </div>

              {!cert.locked ? (
                <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] mb-4">
                  <div>
                    <div className="text-caption">Issued Date</div>
                    <div className="text-body font-semibold text-[var(--text-primary)]">{cert.issueDate}</div>
                  </div>
                  <div>
                    <div className="text-caption">Final Grade</div>
                    <div className="text-body font-bold text-[var(--accent-green)]">Grade {cert.grade} ({cert.score}%)</div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-2 p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] mb-4">
                  <div className="flex justify-between text-caption">
                    <span>Course Completion Required</span>
                    <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{cert.progress}% / 100%</span>
                  </div>
                  <div className="progress-track" style={{ height: 6 }}>
                    <div className="progress-fill" style={{ width: `${cert.progress}%` }} />
                  </div>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-[var(--border)] flex gap-3">
              {!cert.locked ? (
                <>
                  <button className="btn btn-primary btn-sm flex-1">
                    <Eye size={14} /> View Certificate
                  </button>
                  <button className="btn btn-secondary btn-sm flex-1">
                    <Download size={14} /> Download PDF
                  </button>
                </>
              ) : (
                <button className="btn btn-ghost btn-sm w-full" disabled style={{ opacity: 0.6 }}>
                  Complete Course to Unlock Certificate
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
