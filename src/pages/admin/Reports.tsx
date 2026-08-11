import React, { useState } from 'react';
import { Download, FileSpreadsheet, Calendar, CheckCircle2, BarChart3 } from 'lucide-react';

export default function AdminReports() {
  const [downloading, setDownloading] = useState<string | null>(null);

  const reports = [
    { id: 'rep-01', title: 'Cohort Performance Summary', desc: 'Detailed grade distributions, pass rates, and milestone benchmarks.', type: 'CSV', size: '2.4 MB' },
    { id: 'rep-02', title: 'Student Retention & Telemetry', desc: 'Weekly active sessions, login timestamps, and dropout indicators.', type: 'XLSX', size: '4.8 MB' },
    { id: 'rep-03', title: 'Assessment Item Analysis', desc: 'Question-level difficulty indices, swiftness averages, and discrimination scores.', type: 'PDF', size: '1.2 MB' },
    { id: 'rep-04', title: 'Accreditation Compliance Export', desc: 'Auditable course hours, instructor interactions, and certificate verifications.', type: 'PDF', size: '3.1 MB' },
  ];

  const handleDownload = (id: string) => {
    setDownloading(id);
    setTimeout(() => setDownloading(null), 1500);
  };

  return (
    <div className="animate-fade-in flex flex-col gap-6 w-full max-w-5xl mx-auto pb-10">
      {/* ── Page Header ────────────────────────────────────────────── */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-display" style={{ color: 'var(--text-primary)' }}>Academic Reports & Data Export</h1>
          <p className="text-subhead" style={{ marginTop: 2 }}>Generate downloadable institutional audit trails and analytics datasets.</p>
        </div>
      </header>

      {/* ── Reports Grid ───────────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reports.map((report) => (
          <div key={report.id} className="card p-6 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-3">
                <span className="badge badge-grey font-mono">{report.type}</span>
                <span className="text-caption font-mono text-[var(--text-muted)]">{report.size}</span>
              </div>
              <h3 className="text-heading text-[var(--text-primary)] mb-1.5">{report.title}</h3>
              <p className="text-caption leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {report.desc}
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-[var(--border)]">
              <button
                onClick={() => handleDownload(report.id)}
                className="btn btn-secondary btn-sm w-full flex items-center justify-center gap-2"
              >
                {downloading === report.id ? (
                  <><CheckCircle2 size={15} color="var(--accent-green)" /> Generated</>
                ) : (
                  <><Download size={15} /> Export Dataset</>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
