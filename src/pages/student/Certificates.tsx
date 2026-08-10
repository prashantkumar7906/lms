import React from 'react';
import { Award, Download, Eye, Lock } from 'lucide-react';

const MOCK_CERTIFICATES = [
  { id: 'cert-1', course: 'Python Programming Masterclass', date: 'Oct 15, 2025', grade: '98%', status: 'earned' },
  { id: 'cert-2', course: 'Web Development Bootcamp', date: 'Aug 22, 2025', grade: '94%', status: 'earned' },
  { id: 'cert-3', course: 'Data Structures & Algorithms', progress: 45, status: 'locked' },
  { id: 'cert-4', course: 'Database Design and SQL', progress: 15, status: 'locked' },
];

export default function Certificates() {
  return (
    <div className="animate-fade-in flex flex-col gap-6 w-full max-w-7xl mx-auto pb-10">
      <header className="flex flex-col gap-1">
        <h1 className="text-display font-semibold text-[var(--text-primary)]">My Certificates</h1>
        <p className="text-subhead text-[var(--text-secondary)]">View and download your earned credentials.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 delay-100 mt-4">
        {MOCK_CERTIFICATES.map((cert) => (
          <div key={cert.id} className="relative overflow-hidden">
            <div className={`card h-full flex flex-col md:flex-row gap-6 p-6 md:p-8 items-center md:items-start border-2 ${cert.status === 'earned' ? 'border-[var(--accent-orange)]/30 bg-[var(--accent-orange)]/5' : 'border-[var(--border)] bg-[var(--bg-surface)]'}`}>
              
              <div className={`w-24 h-24 shrink-0 rounded-full flex items-center justify-center ${cert.status === 'earned' ? 'bg-[var(--accent-orange)]/20 text-[var(--accent-orange)]' : 'bg-[var(--bg-elevated)] text-[var(--text-muted)]'}`}>
                <Award className="w-12 h-12" />
              </div>
              
              <div className="flex flex-col flex-1 text-center md:text-left gap-3 w-full">
                <div className="flex flex-col gap-1">
                  <span className="text-xs uppercase tracking-widest text-[var(--text-secondary)] font-semibold">Certificate of Completion</span>
                  <h3 className="text-title font-bold text-[var(--text-primary)] leading-tight">{cert.course}</h3>
                </div>
                
                {cert.status === 'earned' ? (
                  <>
                    <div className="flex items-center justify-center md:justify-start gap-4 text-sm mt-2">
                      <div className="flex flex-col">
                        <span className="text-[var(--text-muted)] text-xs">Issued On</span>
                        <span className="font-medium">{cert.date}</span>
                      </div>
                      <div className="w-px h-8 bg-[var(--border)]"></div>
                      <div className="flex flex-col">
                        <span className="text-[var(--text-muted)] text-xs">Grade</span>
                        <span className="font-medium text-[var(--accent-green)]">{cert.grade}</span>
                      </div>
                    </div>
                    <div className="flex gap-3 mt-4">
                      <button className="btn btn-primary flex-1 py-2 text-sm"><Eye className="w-4 h-4 mr-2"/> View</button>
                      <button className="btn btn-secondary flex-1 py-2 text-sm"><Download className="w-4 h-4 mr-2"/> Download</button>
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col gap-2 mt-4 w-full">
                    <div className="flex justify-between text-xs text-[var(--text-secondary)]">
                      <span>Course Progress</span>
                      <span>{cert.progress}%</span>
                    </div>
                    <div className="w-full bg-[var(--bg-elevated)] h-2 rounded-full overflow-hidden">
                      <div className="bg-[var(--text-muted)] h-full rounded-full" style={{ width: `${cert.progress}%` }}></div>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] mt-2 italic">Complete the course to unlock this certificate.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Locked Overlay */}
            {cert.status === 'locked' && (
              <div className="absolute inset-0 bg-[var(--bg-base)]/40 backdrop-blur-[1px] flex items-center justify-center rounded-xl border-2 border-transparent">
                <div className="bg-[var(--bg-elevated)] p-3 rounded-full shadow-lg">
                  <Lock className="w-6 h-6 text-[var(--text-secondary)]" />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
