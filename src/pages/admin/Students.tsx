import React, { useState } from 'react';
import { Search, Filter, MoreVertical, X, Mail, Phone, Book, TrendingUp, AlertCircle } from 'lucide-react';
import { ADMIN_STUDENTS } from '../../data/mockData';

export default function Students() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedStudent, setSelectedStudent] = useState<any>(null);

  const filteredStudents = ADMIN_STUDENTS.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || s.status === statusFilter.toLowerCase().replace(' ', '_');
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="animate-fade-in p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-display">Students</h1>
            <span className="badge badge-blue">{ADMIN_STUDENTS.length} Total</span>
          </div>
          <p className="text-secondary">Manage and monitor student progress.</p>
        </div>
        <button className="btn btn-primary">Invite Student</button>
      </div>

      <div className="card p-4 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary" size={18} />
          <input
            type="text"
            className="input-field w-full pl-10"
            placeholder="Search students by name or email..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          {['All', 'Active', 'At Risk', 'Inactive'].map(f => (
            <button
              key={f}
              onClick={() => setStatusFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-colors ${
                statusFilter === f 
                  ? 'bg-[var(--accent-blue)] text-white' 
                  : 'bg-[var(--bg-elevated)] text-secondary hover:text-primary'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="border-b bg-[var(--bg-elevated)] text-secondary text-sm" style={{ borderColor: 'var(--border)' }}>
                <th className="p-4 font-medium rounded-tl-xl">Student</th>
                <th className="p-4 font-medium">Student ID</th>
                <th className="p-4 font-medium">Program</th>
                <th className="p-4 font-medium">Progress</th>
                <th className="p-4 font-medium">Performance</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium text-right rounded-tr-xl">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr 
                  key={student.id} 
                  className="border-b hover:bg-[var(--bg-hover)] transition-colors cursor-pointer" 
                  style={{ borderColor: 'var(--border)' }}
                  onClick={() => setSelectedStudent(student)}
                >
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold" style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--accent-blue)' }}>
                        {student.name.split(' ').map((n: string) => n[0]).join('')}
                      </div>
                      <div>
                        <div className="font-medium text-primary">{student.name}</div>
                        <div className="text-xs text-secondary">{student.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-secondary font-mono">{student.id}</td>
                  <td className="p-4 text-sm">{student.program}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-elevated)' }}>
                        <div className="h-full rounded-full" style={{ width: `${student.progress}%`, backgroundColor: 'var(--accent-blue)' }} />
                      </div>
                      <span className="text-xs font-medium">{student.progress}%</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="font-medium" style={{ color: student.performance >= 80 ? 'var(--accent-green)' : student.performance >= 60 ? 'var(--accent-orange)' : 'var(--accent-red, #ef4444)' }}>
                      {student.performance}%
                    </span>
                  </td>
                  <td className="p-4">
                    {student.status === 'active' && <span className="badge badge-green">Active</span>}
                    {student.status === 'at_risk' && <span className="badge badge-orange">At Risk</span>}
                    {student.status === 'inactive' && <span className="badge badge-grey">Inactive</span>}
                  </td>
                  <td className="p-4 text-right">
                    <button className="btn btn-ghost btn-sm" onClick={(e) => { e.stopPropagation(); setSelectedStudent(student); }}>View</button>
                  </td>
                </tr>
              ))}
              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-secondary">
                    No students found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t flex items-center justify-between text-sm text-secondary" style={{ borderColor: 'var(--border)' }}>
          <div>Showing {filteredStudents.length} of {ADMIN_STUDENTS.length} students</div>
          <div className="flex gap-2">
            <button className="btn btn-ghost btn-sm disabled:opacity-50" disabled>Previous</button>
            <button className="btn btn-ghost btn-sm disabled:opacity-50" disabled>Next</button>
          </div>
        </div>
      </div>

      {/* Student Detail Modal/Drawer */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-md h-full bg-[var(--bg-surface)] border-l flex flex-col shadow-2xl animate-slide-in-right" style={{ borderColor: 'var(--border)' }}>
            <div className="p-6 border-b flex justify-between items-center" style={{ borderColor: 'var(--border)' }}>
              <h2 className="text-title">Student Profile</h2>
              <button onClick={() => setSelectedStudent(null)} className="p-2 hover:bg-[var(--bg-elevated)] rounded-full transition-colors">
                <X size={20} style={{ color: 'var(--text-secondary)' }} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {/* Header Info */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold" style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--accent-blue)' }}>
                  {selectedStudent.name.split(' ').map((n: string) => n[0]).join('')}
                </div>
                <div>
                  <h3 className="text-heading text-lg">{selectedStudent.name}</h3>
                  <div className="text-secondary font-mono text-sm">{selectedStudent.studentId}</div>
                  <div className="mt-2 flex gap-2">
                    {selectedStudent.status === 'active' && <span className="badge badge-green">Active</span>}
                    {selectedStudent.status === 'at_risk' && <span className="badge badge-orange">At Risk</span>}
                    {selectedStudent.status === 'inactive' && <span className="badge badge-grey">Inactive</span>}
                    <span className="badge badge-blue">{selectedStudent.program}</span>
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="card p-4 space-y-3 bg-[var(--bg-elevated)]">
                <div className="flex items-center gap-3 text-sm">
                  <Mail size={16} className="text-secondary" />
                  <span>{selectedStudent.email}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Phone size={16} className="text-secondary" />
                  <span>+1 (555) 123-4567</span>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="card p-4 bg-[var(--bg-elevated)]">
                  <div className="flex items-center gap-2 text-secondary text-sm mb-2">
                    <Book size={16} /> Progress
                  </div>
                  <div className="text-2xl font-bold">{selectedStudent.progress}%</div>
                </div>
                <div className="card p-4 bg-[var(--bg-elevated)]">
                  <div className="flex items-center gap-2 text-secondary text-sm mb-2">
                    <TrendingUp size={16} /> Performance
                  </div>
                  <div className="text-2xl font-bold" style={{ color: selectedStudent.performance >= 80 ? 'var(--accent-green)' : selectedStudent.performance >= 60 ? 'var(--accent-orange)' : 'var(--accent-red, #ef4444)' }}>
                    {selectedStudent.performance}%
                  </div>
                </div>
              </div>

              {selectedStudent.status === 'at_risk' && (
                <div className="p-4 rounded-lg flex gap-3" style={{ backgroundColor: 'rgba(245, 130, 78, 0.1)', border: '1px solid var(--accent-orange)' }}>
                  <AlertCircle className="shrink-0" style={{ color: 'var(--accent-orange)' }} />
                  <div>
                    <h4 className="font-medium mb-1" style={{ color: 'var(--accent-orange)' }}>At Risk Warning</h4>
                    <p className="text-sm text-secondary">This student has missed 3 consecutive assignments and their performance has dropped below the program average.</p>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="space-y-3 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
                <button className="btn btn-primary w-full">Message Student</button>
                <button className="btn btn-secondary w-full">View Detailed Report</button>
                <button className="btn btn-ghost w-full">Edit Profile</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
