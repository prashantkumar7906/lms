import React, { useState } from 'react';
import { Plus, Search, HelpCircle, Clock, Award, X, Check, FileText } from 'lucide-react';
import { ASSESSMENTS } from '../../data/mockAssessments';

export default function AdminAssessments() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newAssessment, setNewAssessment] = useState({
    title: '',
    courseCode: 'CS-101',
    duration: 30,
    passingScore: 70,
  });

  const filtered = ASSESSMENTS.filter(a => 
    a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.courseCode.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreateModalOpen(false);
  };

  return (
    <div className="animate-fade-in flex flex-col gap-6 w-full max-w-7xl mx-auto pb-10">
      {/* ── Page Header ────────────────────────────────────────────── */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-display" style={{ color: 'var(--text-primary)' }}>Assessment & Exam Builder</h1>
            <span className="badge badge-green">{ASSESSMENTS.length} Assessments</span>
          </div>
          <p className="text-subhead" style={{ marginTop: 2 }}>Configure timed knowledge evaluations, passing criteria, and question pools.</p>
        </div>
        <button 
          onClick={() => setIsCreateModalOpen(true)}
          className="btn btn-primary btn-sm flex items-center gap-2"
        >
          <Plus size={16} /> New Assessment
        </button>
      </header>

      {/* ── Search Bar ─────────────────────────────────────────────── */}
      <section className="card p-4">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
          <input 
            type="text" 
            placeholder="Search assessments..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field w-full pl-9 text-xs"
          />
        </div>
      </section>

      {/* ── Assessments Table ──────────────────────────────────────── */}
      <section className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Assessment</th>
                <th>Course</th>
                <th>Duration</th>
                <th>Questions</th>
                <th>Passing Score</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(assessment => (
                <tr key={assessment.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="kpi-icon-container" style={{ width: 34, height: 34 }}>
                        <FileText size={16} color="var(--accent-purple)" />
                      </div>
                      <div>
                        <div className="text-body font-semibold text-[var(--text-primary)]">{assessment.title}</div>
                        <div className="text-caption font-mono" style={{ color: 'var(--text-muted)' }}>{assessment.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="text-caption font-mono" style={{ color: 'var(--text-secondary)' }}>{assessment.courseCode}</td>
                  <td className="text-caption">{assessment.duration} min</td>
                  <td className="text-caption">{assessment.totalQuestions} items</td>
                  <td>
                    <span className="badge badge-grey">{assessment.passingScore}% Pass</span>
                  </td>
                  <td>
                    <span className="badge badge-green">Active</span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button 
                      className="btn btn-secondary btn-sm"
                      style={{ fontSize: '0.75rem', padding: '4px 10px' }}
                    >
                      Configure
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Create Assessment Modal ─────────────────────────────────── */}
      {isCreateModalOpen && (
        <div className="modal-overlay" onClick={() => setIsCreateModalOpen(false)}>
          <div className="modal-box p-6" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-start border-b border-[var(--border)] pb-4 mb-5">
              <h2 className="text-title" style={{ fontSize: '1.25rem' }}>Create New Assessment</h2>
              <button onClick={() => setIsCreateModalOpen(false)} className="btn btn-ghost btn-sm" style={{ padding: 4 }}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreate} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-label" style={{ color: 'var(--text-secondary)' }}>Assessment Title</label>
                <input 
                  type="text" 
                  placeholder="e.g. Midterm Comprehensive Examination" 
                  value={newAssessment.title}
                  onChange={e => setNewAssessment({ ...newAssessment, title: e.target.value })}
                  className="input-field"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-label" style={{ color: 'var(--text-secondary)' }}>Time Limit (Minutes)</label>
                  <input 
                    type="number" 
                    value={newAssessment.duration}
                    onChange={e => setNewAssessment({ ...newAssessment, duration: Number(e.target.value) })}
                    className="input-field"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-label" style={{ color: 'var(--text-secondary)' }}>Passing Score %</label>
                  <input 
                    type="number" 
                    value={newAssessment.passingScore}
                    onChange={e => setNewAssessment({ ...newAssessment, passingScore: Number(e.target.value) })}
                    className="input-field"
                    required
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[var(--border)] mt-2">
                <button type="button" onClick={() => setIsCreateModalOpen(false)} className="btn btn-ghost">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Create Assessment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export { AdminAssessments };
