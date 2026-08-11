import React, { useState } from 'react';
import { Search, Filter, MoreVertical, X, Mail, Phone, BookOpen, AlertCircle, CheckCircle2, UserCheck, ShieldAlert } from 'lucide-react';
import { ADMIN_STUDENTS } from '../../data/mockData';

export default function AdminStudents() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedStudent, setSelectedStudent] = useState<any>(null);

  const filteredStudents = ADMIN_STUDENTS.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          student.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || 
                          (statusFilter === 'Active' && student.status === 'active') ||
                          (statusFilter === 'At Risk' && student.status === 'at_risk') ||
                          (statusFilter === 'Inactive' && student.status === 'inactive');
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="animate-fade-in flex flex-col gap-6 w-full max-w-7xl mx-auto pb-10">
      {/* ── Page Header ────────────────────────────────────────────── */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-display" style={{ color: 'var(--text-primary)' }}>Student Directory & Cohorts</h1>
            <span className="badge badge-green">{ADMIN_STUDENTS.length} Enrolled</span>
          </div>
          <p className="text-subhead" style={{ marginTop: 2 }}>Monitor academic progress, identify at-risk students, and inspect performance telemetry.</p>
        </div>
      </header>

      {/* ── Filter Bar ─────────────────────────────────────────────── */}
      <section className="card p-4 flex flex-col sm:flex-row gap-3 justify-between items-center">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
          <input 
            type="text" 
            placeholder="Search by student name, ID, or email..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field w-full pl-9 text-xs"
          />
        </div>

        <div className="flex gap-1 p-1 bg-[var(--bg-elevated)] rounded-lg border border-[var(--border)] self-start sm:self-auto">
          {['All', 'Active', 'At Risk', 'Inactive'].map(tab => (
            <button
              key={tab}
              onClick={() => setStatusFilter(tab)}
              className="btn btn-ghost btn-sm"
              style={{
                padding: '4px 12px',
                fontSize: '0.75rem',
                borderRadius: 6,
                background: statusFilter === tab ? 'var(--bg-surface)' : 'transparent',
                color: statusFilter === tab ? 'var(--text-primary)' : 'var(--text-muted)',
                boxShadow: statusFilter === tab ? 'var(--shadow-card)' : 'none',
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </section>

      {/* ── Students Data Table ─────────────────────────────────────── */}
      <section className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Student ID</th>
                <th>Enrolled Courses</th>
                <th>Overall Progress</th>
                <th>Performance</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map(student => (
                <tr key={student.id} className="cursor-pointer" onClick={() => setSelectedStudent(student)}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: '50%',
                          background: 'rgba(57,168,65,0.15)',
                          border: '1px solid rgba(57,168,65,0.3)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          color: 'var(--accent-green)',
                        }}
                      >
                        {student.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="text-body font-medium text-[var(--text-primary)]">{student.name}</div>
                        <div className="text-caption text-[var(--text-muted)]">{student.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="text-caption font-mono" style={{ color: 'var(--text-secondary)' }}>{student.id}</td>
                  <td className="text-caption font-medium">{student.courses || 4} Courses</td>
                  <td>
                    <div className="flex items-center gap-2" style={{ maxWidth: 140 }}>
                      <div className="progress-track" style={{ height: 5 }}>
                        <div className="progress-fill" style={{ width: `${student.progress}%` }} />
                      </div>
                      <span className="text-caption font-semibold">{student.progress}%</span>
                    </div>
                  </td>
                  <td>
                    <span
                      style={{
                        fontWeight: 700,
                        fontSize: '0.875rem',
                        color: student.performance >= 80 ? 'var(--accent-green)' : student.performance >= 60 ? 'var(--accent-orange)' : 'var(--accent-red)',
                      }}
                    >
                      {student.performance}%
                    </span>
                  </td>
                  <td>
                    {student.status === 'active' && <span className="badge badge-green">Active</span>}
                    {student.status === 'at_risk' && <span className="badge badge-orange">At Risk</span>}
                    {student.status === 'inactive' && <span className="badge badge-grey">Inactive</span>}
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button 
                      onClick={(e) => { e.stopPropagation(); setSelectedStudent(student); }}
                      className="btn btn-secondary btn-sm"
                      style={{ fontSize: '0.75rem', padding: '4px 10px' }}
                    >
                      Inspect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Slide-Over Profile Drawer ──────────────────────────────── */}
      {selectedStudent && (
        <div className="modal-overlay" onClick={() => setSelectedStudent(null)}>
          <div 
            className="animate-slide-in-right"
            onClick={e => e.stopPropagation()}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              bottom: 0,
              width: minScreen(460),
              background: 'var(--bg-surface)',
              borderLeft: '1px solid var(--border-light)',
              boxShadow: 'var(--shadow-dropdown)',
              display: 'flex',
              flexDirection: 'column',
              zIndex: 60,
              overflowY: 'auto',
              padding: 24,
            }}
          >
            <div className="flex justify-between items-start border-b border-[var(--border)] pb-4 mb-5">
              <div>
                <span className="badge badge-grey mb-1">Student Record</span>
                <h2 className="text-title" style={{ fontSize: '1.25rem' }}>{selectedStudent.name}</h2>
                <span className="text-caption font-mono" style={{ color: 'var(--text-muted)' }}>{selectedStudent.id}</span>
              </div>
              <button 
                onClick={() => setSelectedStudent(null)}
                className="btn btn-ghost btn-sm"
                style={{ padding: 4 }}
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex flex-col gap-5 flex-1">
              {/* Alert if at risk */}
              {selectedStudent.status === 'at_risk' && (
                <div className="p-4 rounded-xl border flex items-start gap-3 bg-[rgba(249,153,48,0.1)] border-[rgba(249,153,48,0.3)]">
                  <ShieldAlert size={20} color="var(--accent-orange)" className="shrink-0 mt-0.5" />
                  <div>
                    <div className="text-subhead font-semibold text-[var(--accent-orange)]">Academic Intervention Alert</div>
                    <p className="text-caption text-[var(--text-secondary)] mt-1">
                      Student is below 60% average milestone completion. Schedule a mentor advising check-in.
                    </p>
                  </div>
                </div>
              )}

              {/* Stats Card */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] text-center">
                  <div className="text-caption">Overall Completion</div>
                  <div className="text-title font-extrabold text-[var(--accent-green)] mt-1">{selectedStudent.progress}%</div>
                </div>
                <div className="p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] text-center">
                  <div className="text-caption">Academic Score</div>
                  <div className="text-title font-extrabold text-[var(--text-primary)] mt-1">{selectedStudent.performance}%</div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="flex flex-col gap-2.5">
                <h3 className="text-label" style={{ color: 'var(--text-muted)' }}>Contact Information</h3>
                <div className="p-3 rounded-lg bg-[var(--bg-elevated)] flex items-center gap-3 text-caption">
                  <Mail size={15} color="var(--text-muted)" />
                  <span style={{ color: 'var(--text-primary)' }}>{selectedStudent.email}</span>
                </div>
                <div className="p-3 rounded-lg bg-[var(--bg-elevated)] flex items-center gap-3 text-caption">
                  <Phone size={15} color="var(--text-muted)" />
                  <span style={{ color: 'var(--text-primary)' }}>+1 (555) 019-2834</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-4 border-t border-[var(--border)] mt-6">
              <button onClick={() => setSelectedStudent(null)} className="btn btn-secondary flex-1">
                Close
              </button>
              <button className="btn btn-primary flex-1">
                Contact Student
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function minScreen(width: number) {
  return `min(${width}px, 100vw)`;
}
