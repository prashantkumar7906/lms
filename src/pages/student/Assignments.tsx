import React, { useState, useMemo } from 'react';
import { Calendar, FileText, CheckCircle, Clock, AlertCircle, X, Upload } from 'lucide-react';
import { ASSIGNMENTS } from '../../data/mockAssignments';

export default function Assignments() {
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
    if (status === 'submitted' || status === 'graded') return 'var(--text-secondary)';
    const due = new Date(dueDate).getTime();
    const now = new Date().getTime();
    const diffDays = (due - now) / (1000 * 3600 * 24);
    if (diffDays < 0) return 'var(--accent-red, #ef4444)';
    if (diffDays <= 2) return 'var(--accent-orange)';
    return 'var(--accent-green)';
  };

  return (
    <div className="animate-fade-in p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-display mb-2">Assignments</h1>
          <p className="text-secondary">Manage and submit your course assignments.</p>
        </div>
        <div className="flex gap-4">
          <div className="card px-4 py-2 flex items-center gap-2">
            <div style={{ backgroundColor: 'var(--bg-elevated)', padding: '8px', borderRadius: '8px' }}>
              <FileText size={20} style={{ color: 'var(--accent-blue)' }} />
            </div>
            <div>
              <div className="text-label text-secondary">Total</div>
              <div className="text-heading">{stats.total}</div>
            </div>
          </div>
          <div className="card px-4 py-2 flex items-center gap-2">
            <div style={{ backgroundColor: 'var(--bg-elevated)', padding: '8px', borderRadius: '8px' }}>
              <CheckCircle size={20} style={{ color: 'var(--accent-green)' }} />
            </div>
            <div>
              <div className="text-label text-secondary">Submitted</div>
              <div className="text-heading">{stats.submitted}</div>
            </div>
          </div>
          <div className="card px-4 py-2 flex items-center gap-2">
            <div style={{ backgroundColor: 'var(--bg-elevated)', padding: '8px', borderRadius: '8px' }}>
              <Clock size={20} style={{ color: 'var(--accent-orange)' }} />
            </div>
            <div>
              <div className="text-label text-secondary">Pending</div>
              <div className="text-heading">{stats.pending}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-2 border-b" style={{ borderColor: 'var(--border)' }}>
        {['All', 'Pending', 'Submitted', 'Graded', 'Late'].map(tab => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-2 text-label transition-colors border-b-2 ${
              filter === tab 
                ? 'text-primary' 
                : 'text-secondary border-transparent hover:text-primary'
            }`}
            style={{ borderColor: filter === tab ? 'var(--accent-blue)' : 'transparent' }}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAssignments.map((assignment, idx) => (
          <div key={assignment.id} className="card p-5 flex flex-col hover:bg-[var(--bg-hover)] transition-colors cursor-pointer delay-100" onClick={() => setSelectedAssignment(assignment)}>
            <div className="flex justify-between items-start mb-4">
              <span className="badge badge-grey">{assignment.courseCode}</span>
              {getStatusBadge(assignment.status)}
            </div>
            <h3 className="text-title mb-2 flex-grow">{assignment.title}</h3>
            <div className="flex items-center gap-4 mt-auto pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
              <div className="flex items-center gap-1.5 text-label" style={{ color: getDueDateColor(assignment.dueDate, assignment.status) }}>
                <Calendar size={14} />
                <span>Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
              </div>
              {assignment.status === 'graded' && (
                <div className="ml-auto font-medium" style={{ color: 'var(--accent-green)' }}>
                  Score: {assignment.score}/{assignment.maxScore}
                </div>
              )}
            </div>
            <button className="btn btn-secondary w-full mt-4">
              {['submitted', 'graded'].includes(assignment.status) ? 'View Details' : 'View / Submit'}
            </button>
          </div>
        ))}
      </div>

      {selectedAssignment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="card w-full max-w-3xl max-h-[90vh] overflow-y-auto" style={{ backgroundColor: 'var(--bg-surface)' }}>
            <div className="flex justify-between items-center p-6 border-b sticky top-0" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)' }}>
              <div>
                <span className="badge badge-grey mb-2">{selectedAssignment.courseCode}</span>
                <h2 className="text-heading">{selectedAssignment.title}</h2>
              </div>
              <button onClick={() => setSelectedAssignment(null)} className="p-2 hover:bg-[var(--bg-elevated)] rounded-full transition-colors">
                <X size={24} style={{ color: 'var(--text-secondary)' }} />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-title mb-2">Description</h3>
                <p className="text-body text-secondary">{selectedAssignment.description}</p>
              </div>
              {selectedAssignment.instructions && (
                <div>
                  <h3 className="text-title mb-2">Instructions</h3>
                  <ul className="list-disc pl-5 text-secondary space-y-1">
                    {selectedAssignment.instructions.map((inst: string, i: number) => (
                      <li key={i}>{inst}</li>
                    ))}
                  </ul>
                </div>
              )}
              {selectedAssignment.status === 'graded' && (
                <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                  <h3 className="text-title mb-2" style={{ color: 'var(--accent-green)' }}>Graded: {selectedAssignment.score}/{selectedAssignment.maxScore}</h3>
                  {selectedAssignment.feedback && (
                    <p className="text-secondary italic">" {selectedAssignment.feedback} "</p>
                  )}
                </div>
              )}
              {!['submitted', 'graded'].includes(selectedAssignment.status) && (
                <div className="space-y-4">
                  <h3 className="text-title">Your Submission</h3>
                  <textarea 
                    className="input-field w-full h-32 resize-none"
                    placeholder="Type your answer or add links here..."
                  ></textarea>
                  <div className="border-2 border-dashed rounded-lg p-8 text-center flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-[var(--bg-elevated)] transition-colors" style={{ borderColor: 'var(--border)' }}>
                    <Upload size={32} style={{ color: 'var(--text-secondary)' }} />
                    <p className="text-primary font-medium">Click to upload files</p>
                    <p className="text-secondary text-sm">PDF, DOCX, ZIP up to 50MB</p>
                  </div>
                </div>
              )}
            </div>
            <div className="p-6 border-t flex justify-end gap-3 bg-[var(--bg-surface)] sticky bottom-0" style={{ borderColor: 'var(--border)' }}>
              <button onClick={() => setSelectedAssignment(null)} className="btn btn-ghost">Close</button>
              {!['submitted', 'graded'].includes(selectedAssignment.status) && (
                <button className="btn btn-primary" onClick={() => setSelectedAssignment(null)}>Submit Assignment</button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
