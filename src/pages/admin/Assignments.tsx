import React, { useState } from 'react';
import { Search, Filter, CheckCircle2, Clock, X, Check, FileText } from 'lucide-react';
import { ASSIGNMENTS } from '../../data/mockAssignments';

export default function AdminAssignments() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedSubmission, setSelectedSubmission] = useState<any>(null);
  const [gradeScore, setGradeScore] = useState(90);
  const [feedback, setFeedback] = useState('');

  const adminAssignmentsList = ASSIGNMENTS.map(a => ({
    id: a.id,
    title: a.title,
    course: a.courseName,
    dueDate: a.dueDate,
    submitted: 42,
    pendingReview: a.status === 'submitted' || a.status === 'in_progress' ? 14 : 0,
    avgGrade: a.score || 88,
  }));

  const filtered = adminAssignmentsList.filter(a => {
    const matchesSearch = a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          a.course.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' ||
                          (statusFilter === 'Pending' && a.pendingReview > 0);
    return matchesSearch && matchesStatus;
  });

  const handleGrade = (e: React.FormEvent) => {
    e.preventDefault();
    setSelectedSubmission(null);
  };

  return (
    <div className="animate-fade-in flex flex-col gap-6 w-full max-w-7xl mx-auto pb-10">
      {/* ── Page Header ────────────────────────────────────────────── */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-display" style={{ color: 'var(--text-primary)' }}>Assignment Grading Queue</h1>
            <span className="badge badge-orange">14 Pending Reviews</span>
          </div>
          <p className="text-subhead" style={{ marginTop: 2 }}>Review homework submissions, test cases, and provide qualitative feedback.</p>
        </div>
      </header>

      {/* ── Search & Filter ────────────────────────────────────────── */}
      <section className="card p-4 flex flex-col sm:flex-row gap-3 justify-between items-center">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
          <input 
            type="text" 
            placeholder="Search assignments or courses..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field w-full pl-9 text-xs"
          />
        </div>

        <div className="flex gap-1 p-1 bg-[var(--bg-elevated)] rounded-lg border border-[var(--border)] self-start sm:self-auto">
          {['All', 'Pending Review'].map(tab => (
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

      {/* ── Submissions Table ──────────────────────────────────────── */}
      <section className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Assignment</th>
                <th>Course</th>
                <th>Due Date</th>
                <th>Total Submitted</th>
                <th>Pending Review</th>
                <th>Avg Grade</th>
                <th style={{ textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(assignment => (
                <tr key={assignment.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="kpi-icon-container" style={{ width: 34, height: 34 }}>
                        <FileText size={16} color="var(--accent-blue)" />
                      </div>
                      <div>
                        <div className="text-body font-semibold text-[var(--text-primary)]">{assignment.title}</div>
                        <div className="text-caption font-mono" style={{ color: 'var(--text-muted)' }}>{assignment.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="text-caption" style={{ color: 'var(--text-secondary)' }}>{assignment.course}</td>
                  <td className="text-caption" style={{ color: 'var(--text-muted)' }}>{assignment.dueDate}</td>
                  <td className="text-caption font-medium">{assignment.submitted} Submissions</td>
                  <td>
                    {assignment.pendingReview > 0 ? (
                      <span className="badge badge-orange">{assignment.pendingReview} Pending</span>
                    ) : (
                      <span className="badge badge-green">All Graded</span>
                    )}
                  </td>
                  <td>
                    <span className="text-body font-bold text-[var(--accent-green)]">{assignment.avgGrade}%</span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button 
                      onClick={() => { setSelectedSubmission(assignment); setGradeScore(90); }}
                      className="btn btn-secondary btn-sm"
                      style={{ fontSize: '0.75rem', padding: '4px 10px' }}
                    >
                      Grade Queue
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Grading Review Modal ────────────────────────────────────── */}
      {selectedSubmission && (
        <div className="modal-overlay" onClick={() => setSelectedSubmission(null)}>
          <div className="modal-box p-6" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-start border-b border-[var(--border)] pb-4 mb-5">
              <div>
                <span className="badge badge-grey mb-1">{selectedSubmission.course}</span>
                <h2 className="text-title" style={{ fontSize: '1.25rem' }}>{selectedSubmission.title}</h2>
              </div>
              <button onClick={() => setSelectedSubmission(null)} className="btn btn-ghost btn-sm" style={{ padding: 4 }}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleGrade} className="flex flex-col gap-4">
              <div className="p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                <div className="text-caption">Reviewing next queued student submission</div>
                <div className="text-body font-semibold text-[var(--text-primary)] mt-1">Prashant Kumar (STU-2024-8841)</div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-label" style={{ color: 'var(--text-secondary)' }}>Score (out of 100)</label>
                <input 
                  type="number" 
                  min={0} 
                  max={100}
                  value={gradeScore} 
                  onChange={e => setGradeScore(Number(e.target.value))}
                  className="input-field" 
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-label" style={{ color: 'var(--text-secondary)' }}>Qualitative Instructor Feedback</label>
                <textarea 
                  rows={4}
                  placeholder="Excellent modular design and comprehensive edge-case handling..." 
                  value={feedback}
                  onChange={e => setFeedback(e.target.value)}
                  className="input-field resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[var(--border)] mt-2">
                <button type="button" onClick={() => setSelectedSubmission(null)} className="btn btn-ghost">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Submit Grade & Next
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export { AdminAssignments };
