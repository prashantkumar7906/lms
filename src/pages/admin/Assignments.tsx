import React, { useState } from 'react';
import { Search, CheckCircle, Clock, AlertCircle, X } from 'lucide-react';
import { ADMIN_ASSIGNMENTS } from '../../data/mockAssignments';

export function AdminAssignments() {
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterCourse, setFilterCourse] = useState('all');
  const [isGradingModalOpen, setIsGradingModalOpen] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState<any>(null);
  const [score, setScore] = useState('');
  const [feedback, setFeedback] = useState('');

  const handleGradeClick = (assignment: any) => {
    setSelectedAssignment(assignment);
    setScore(assignment.score?.toString() || '');
    setFeedback('');
    setIsGradingModalOpen(true);
  };

  const handleGradeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsGradingModalOpen(false);
  };

  // Safe fallback if mock data is missing
  const assignments = ADMIN_ASSIGNMENTS || [];

  const filteredAssignments = assignments.filter((assignment: any) => {
    if (filterStatus !== 'all' && assignment.status !== filterStatus) return false;
    if (filterCourse !== 'all' && assignment.course !== filterCourse) return false;
    return true;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'submitted': return <span className="badge badge-blue"><Clock className="w-3 h-3 mr-1" /> Pending</span>;
      case 'graded': return <span className="badge badge-green"><CheckCircle className="w-3 h-3 mr-1" /> Graded</span>;
      case 'late': return <span className="badge badge-red"><AlertCircle className="w-3 h-3 mr-1" /> Late</span>;
      default: return <span className="badge badge-grey">{status}</span>;
    }
  };

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-heading text-2xl font-bold text-[var(--text-primary)]">Assignment Management</h1>
          <p className="text-body text-[var(--text-secondary)] mt-1">Total Pending: 14 • Graded: 8</p>
        </div>
      </div>

      <div className="card p-4 flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-secondary)]" />
          <input
            type="text"
            placeholder="Search student or assignment..."
            className="input-field w-full pl-9"
          />
        </div>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="input-field"
        >
          <option value="all">All Statuses</option>
          <option value="submitted">Submitted (Pending)</option>
          <option value="graded">Graded</option>
          <option value="late">Late</option>
        </select>
        <select
          value={filterCourse}
          onChange={(e) => setFilterCourse(e.target.value)}
          className="input-field"
        >
          <option value="all">All Courses</option>
          <option value="CS101">CS101</option>
          <option value="CS202">CS202</option>
        </select>
      </div>

      <div className="card overflow-x-auto">
        <table className="data-table w-full text-left border-collapse">
          <thead>
            <tr>
              <th className="p-4 border-b border-[var(--border)] text-label text-[var(--text-secondary)]">Student</th>
              <th className="p-4 border-b border-[var(--border)] text-label text-[var(--text-secondary)]">Assignment</th>
              <th className="p-4 border-b border-[var(--border)] text-label text-[var(--text-secondary)]">Course</th>
              <th className="p-4 border-b border-[var(--border)] text-label text-[var(--text-secondary)]">Submitted</th>
              <th className="p-4 border-b border-[var(--border)] text-label text-[var(--text-secondary)]">Status</th>
              <th className="p-4 border-b border-[var(--border)] text-label text-[var(--text-secondary)]">Score</th>
              <th className="p-4 border-b border-[var(--border)] text-label text-[var(--text-secondary)]">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredAssignments.map((assignment: any) => (
              <tr key={assignment.id} className="border-b border-[var(--border-light)] hover:bg-[var(--bg-hover)]">
                <td className="p-4">
                  <div className="font-medium text-[var(--text-primary)]">{assignment.studentName || 'Student'}</div>
                  <div className="text-caption text-[var(--text-secondary)]">{assignment.studentId || 'ID'}</div>
                </td>
                <td className="p-4 text-[var(--text-primary)] font-medium">{assignment.title}</td>
                <td className="p-4 text-[var(--text-secondary)]">{assignment.course}</td>
                <td className="p-4 text-[var(--text-secondary)]">{assignment.submittedDate}</td>
                <td className="p-4">{getStatusBadge(assignment.status)}</td>
                <td className="p-4 font-bold text-[var(--text-primary)]">{assignment.score ? assignment.score + '/100' : '-'}</td>
                <td className="p-4">
                  <button onClick={() => handleGradeClick(assignment)} className="btn btn-primary btn-sm">
                    {assignment.status === 'graded' ? 'Regrade' : 'Grade'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isGradingModalOpen && selectedAssignment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="card w-full max-w-md p-6 relative">
            <button
              onClick={() => setIsGradingModalOpen(false)}
              className="absolute top-4 right-4 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-bold text-[var(--text-primary)] mb-1">Grade Assignment</h2>
            <p className="text-sm text-[var(--text-secondary)] mb-6">
              {selectedAssignment.studentName} - {selectedAssignment.title}
            </p>
            <form onSubmit={handleGradeSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Score (0-100)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  required
                  value={score}
                  onChange={(e) => setScore(e.target.value)}
                  className="input-field w-full"
                  placeholder="e.g. 95"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Feedback</label>
                <textarea
                  required
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  className="input-field w-full h-24 resize-none"
                  placeholder="Great work on..."
                />
              </div>
              <div className="pt-2 flex justify-end gap-3">
                <button type="button" onClick={() => setIsGradingModalOpen(false)} className="btn btn-ghost">Cancel</button>
                <button type="submit" className="btn btn-primary">Submit Grade</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
