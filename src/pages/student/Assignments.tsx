import React, { useState, useMemo } from 'react';
import { Calendar, FileText, CheckCircle2, Clock, AlertCircle, X, Upload, Check } from 'lucide-react';
import { ASSIGNMENTS } from '../../data/mockAssignments';

export default function StudentAssignments() {
  const [filter, setFilter] = useState('All');
  const [selectedAssignment, setSelectedAssignment] = useState<any>(null);

  const stats = useMemo(() => {
    return {
      total: ASSIGNMENTS.length,
      submitted: ASSIGNMENTS.filter(a => a.status === 'submitted').length,
      pending: ASSIGNMENTS.filter(a => a.status === 'not_started' || a.status === 'in_progress').length,
      graded: ASSIGNMENTS.filter(a => a.status === 'graded').length,
    };
  }, []);

  const filteredAssignments = useMemo(() => {
    if (filter === 'All') return ASSIGNMENTS;
    if (filter === 'Pending') return ASSIGNMENTS.filter(a => ['not_started', 'in_progress'].includes(a.status));
    if (filter === 'Submitted') return ASSIGNMENTS.filter(a => a.status === 'submitted');
    if (filter === 'Graded') return ASSIGNMENTS.filter(a => a.status === 'graded');
    if (filter === 'Late') return ASSIGNMENTS.filter(a => a.status === 'late');
    return ASSIGNMENTS;
  }, [filter]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'not_started': return <span className="badge badge-grey">Not Started</span>;
      case 'in_progress': return <span className="badge badge-blue">In Progress</span>;
      case 'submitted': return <span className="badge badge-purple">Submitted</span>;
      case 'graded': return <span className="badge badge-green">Graded</span>;
      case 'late': return <span className="badge badge-red">Late</span>;
      default: return null;
    }
  };

  const getDueDateColor = (dueDate: string, status: string) => {
    if (status === 'submitted' || status === 'graded') return 'var(--text-muted)';
    const due = new Date(dueDate).getTime();
    const now = new Date().getTime();
    const diffDays = (due - now) / (1000 * 3600 * 24);
    if (diffDays < 0) return 'var(--accent-red)';
    if (diffDays <= 2) return 'var(--accent-orange)';
    return 'var(--accent-green)';
  };

  return (
    <div className="animate-fade-in flex flex-col gap-6 w-full max-w-7xl mx-auto">
      {/* ── Header & KPI Row ───────────────────────────────────────── */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-display" style={{ color: 'var(--text-primary)' }}>Assignments & Projects</h1>
          <p className="text-subhead" style={{ marginTop: 2 }}>Submit homework, coding exercises, and view graded feedback.</p>
        </div>
        <div className="flex gap-3 flex-wrap">
          <div className="card px-3.5 py-2 flex items-center gap-3">
            <div className="kpi-icon-container" style={{ width: 32, height: 32 }}>
              <FileText size={16} color="var(--accent-blue)" />
            </div>
            <div>
              <div className="text-caption" style={{ color: 'var(--text-muted)', lineHeight: 1 }}>Total</div>
              <div className="text-heading" style={{ fontSize: '1rem' }}>{stats.total}</div>
            </div>
          </div>
          <div className="card px-3.5 py-2 flex items-center gap-3">
            <div className="kpi-icon-container" style={{ width: 32, height: 32 }}>
              <CheckCircle2 size={16} color="var(--accent-green)" />
            </div>
            <div>
              <div className="text-caption" style={{ color: 'var(--text-muted)', lineHeight: 1 }}>Graded</div>
              <div className="text-heading" style={{ fontSize: '1rem' }}>{stats.graded}</div>
            </div>
          </div>
          <div className="card px-3.5 py-2 flex items-center gap-3">
            <div className="kpi-icon-container" style={{ width: 32, height: 32 }}>
              <Clock size={16} color="var(--accent-orange)" />
            </div>
            <div>
              <div className="text-caption" style={{ color: 'var(--text-muted)', lineHeight: 1 }}>Pending</div>
              <div className="text-heading" style={{ fontSize: '1rem' }}>{stats.pending}</div>
            </div>
          </div>
        </div>
      </header>

      {/* ── Status Tabs ────────────────────────────────────────────── */}
      <div className="flex gap-2 border-b border-[var(--border)] overflow-x-auto">
        {['All', 'Pending', 'Submitted', 'Graded', 'Late'].map(tab => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className="btn btn-ghost"
            style={{
              borderRadius: 0,
              padding: '10px 18px',
              borderBottom: filter === tab ? '2px solid var(--accent-green)' : '2px solid transparent',
              color: filter === tab ? 'var(--text-primary)' : 'var(--text-muted)',
              fontWeight: filter === tab ? 600 : 400,
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* ── Assignments Card Grid ──────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAssignments.map((assignment) => (
          <div
            key={assignment.id}
            className="card flex flex-col justify-between hover:border-[var(--border-light)] transition-all cursor-pointer group"
            onClick={() => setSelectedAssignment(assignment)}
          >
            <div>
              <div className="flex justify-between items-start mb-3">
                <span className="badge badge-grey font-mono">{assignment.courseCode}</span>
                {getStatusBadge(assignment.status)}
              </div>
              <h3 className="text-heading group-hover:text-[var(--accent-green)] transition-colors mb-2">
                {assignment.title}
              </h3>
              <p className="text-caption line-clamp-2 mb-4" style={{ lineHeight: 1.5 }}>
                {assignment.description}
              </p>
            </div>

            <div className="flex flex-col gap-3 pt-3 border-t border-[var(--border)]">
              <div className="flex items-center justify-between text-caption">
                <div className="flex items-center gap-1.5" style={{ color: getDueDateColor(assignment.dueDate, assignment.status), fontWeight: 500 }}>
                  <Calendar size={13} />
                  <span>Due {new Date(assignment.dueDate).toLocaleDateString()}</span>
                </div>
                {assignment.status === 'graded' && (
                  <span className="badge badge-green">
                    Score: {assignment.score}/{assignment.maxScore}
                  </span>
                )}
              </div>

              <button className="btn btn-secondary btn-sm w-full">
                {['submitted', 'graded'].includes(assignment.status) ? 'View Submission' : 'Submit Assignment'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ── Assignment Detail / Submission Modal ───────────────────── */}
      {selectedAssignment && (
        <div className="modal-overlay" onClick={() => setSelectedAssignment(null)}>
          <div className="modal-box p-6" onClick={e => e.stopPropagation()} style={{ maxWidth: 640 }}>
            <div className="flex justify-between items-start border-b border-[var(--border)] pb-4 mb-5">
              <div>
                <span className="badge badge-grey mb-1">{selectedAssignment.courseCode}</span>
                <h2 className="text-title" style={{ fontSize: '1.25rem' }}>{selectedAssignment.title}</h2>
              </div>
              <button
                onClick={() => setSelectedAssignment(null)}
                className="btn btn-ghost btn-sm"
                style={{ padding: 4 }}
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex flex-col gap-5">
              <div>
                <h3 className="text-heading mb-1" style={{ fontSize: '0.9375rem' }}>Project Instructions</h3>
                <p className="text-body" style={{ lineHeight: 1.6 }}>{selectedAssignment.description}</p>
              </div>

              {selectedAssignment.status === 'graded' && (
                <div className="p-4 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                  <div className="flex items-center gap-2 text-subhead font-semibold text-[var(--accent-green)] mb-1">
                    <CheckCircle2 size={16} /> Graded: {selectedAssignment.score} / {selectedAssignment.maxScore}
                  </div>
                  {selectedAssignment.feedback && (
                    <p className="text-caption italic text-[var(--text-secondary)]">"{selectedAssignment.feedback}"</p>
                  )}
                </div>
              )}

              {!['submitted', 'graded'].includes(selectedAssignment.status) && (
                <div className="flex flex-col gap-3">
                  <label className="text-label" style={{ color: 'var(--text-secondary)' }}>Your Solution / Repository URL</label>
                  <textarea 
                    className="input-field h-24 resize-none text-sm"
                    placeholder="Paste your git repository link or write your solution..."
                  />
                  <div
                    className="p-6 rounded-xl border border-dashed text-center flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-[var(--bg-elevated)] transition-colors"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <Upload size={24} color="var(--text-muted)" />
                    <span className="text-body font-medium" style={{ color: 'var(--text-primary)' }}>Upload Attachments</span>
                    <span className="text-caption" style={{ color: 'var(--text-muted)' }}>ZIP, PDF, or Markdown up to 25MB</span>
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-3 pt-5 mt-5 border-t border-[var(--border)]">
              <button onClick={() => setSelectedAssignment(null)} className="btn btn-ghost">
                Close
              </button>
              {!['submitted', 'graded'].includes(selectedAssignment.status) && (
                <button
                  className="btn btn-primary"
                  onClick={() => setSelectedAssignment(null)}
                >
                  Submit for Review
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
