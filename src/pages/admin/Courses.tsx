import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, MoreVertical, Edit, FolderOpen, Archive, X } from 'lucide-react';
import { COURSES } from '../../data/mockCourses';

export default function AdminCourses() {
  const [search, setSearch] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const navigate = useNavigate();

  const filteredCourses = COURSES.filter(c => c.title.toLowerCase().includes(search.toLowerCase()) || c.code.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="animate-fade-in p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-display mb-1">Course Management</h1>
          <p className="text-secondary">Create and manage your educational content.</p>
        </div>
        <button className="btn btn-primary flex items-center gap-2" onClick={() => setShowCreateModal(true)}>
          <Plus size={18} /> Create Course
        </button>
      </div>

      <div className="card p-4 flex items-center">
        <div className="relative flex-1 w-full max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary" size={18} />
          <input
            type="text"
            className="input-field w-full pl-10"
            placeholder="Search courses by name or code..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="border-b bg-[var(--bg-elevated)] text-secondary text-sm" style={{ borderColor: 'var(--border)' }}>
                <th className="p-4 font-medium rounded-tl-xl">Course</th>
                <th className="p-4 font-medium">Code</th>
                <th className="p-4 font-medium">Students</th>
                <th className="p-4 font-medium">Avg Progress</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium text-right rounded-tr-xl">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCourses.map((course) => (
                <tr key={course.id} className="border-b hover:bg-[var(--bg-hover)] transition-colors" style={{ borderColor: 'var(--border)' }}>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg bg-[var(--bg-elevated)]">
                        {course.icon || '📚'}
                      </div>
                      <div className="font-medium text-primary">{course.title}</div>
                    </div>
                  </td>
                  <td className="p-4 text-sm font-mono text-secondary">{course.code}</td>
                  <td className="p-4 text-sm">{Math.floor(Math.random() * 200) + 20}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-elevated)' }}>
                        <div className="h-full rounded-full" style={{ width: `${course.progress || Math.floor(Math.random() * 60 + 20)}%`, backgroundColor: 'var(--accent-blue)' }} />
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="badge badge-green">Published</span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        className="btn btn-ghost btn-sm flex items-center gap-1 text-xs"
                        onClick={() => navigate(`/admin/courses/${course.id}`)}
                      >
                        <FolderOpen size={14} /> Content
                      </button>
                      <button className="p-1.5 text-secondary hover:text-primary transition-colors rounded hover:bg-[var(--bg-elevated)]">
                        <MoreVertical size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredCourses.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-secondary">
                    No courses found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="card w-full max-w-lg bg-[var(--bg-surface)]">
            <div className="flex justify-between items-center p-6 border-b" style={{ borderColor: 'var(--border)' }}>
              <h2 className="text-heading">Create New Course</h2>
              <button onClick={() => setShowCreateModal(false)} className="p-2 hover:bg-[var(--bg-elevated)] rounded-full transition-colors">
                <X size={20} style={{ color: 'var(--text-secondary)' }} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1.5 text-secondary">Course Title</label>
                <input type="text" className="input-field w-full" placeholder="e.g. Advanced Machine Learning" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5 text-secondary">Course Code</label>
                  <input type="text" className="input-field w-full" placeholder="e.g. CS-401" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5 text-secondary">Category</label>
                  <select className="input-field w-full bg-[var(--bg-base)]">
                    <option>Computer Science</option>
                    <option>Mathematics</option>
                    <option>Business</option>
                    <option>Design</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5 text-secondary">Instructor</label>
                <input type="text" className="input-field w-full" placeholder="Instructor Name" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5 text-secondary">Description</label>
                <textarea className="input-field w-full h-24 resize-none" placeholder="Brief course description..."></textarea>
              </div>
            </div>
            <div className="p-6 border-t flex justify-end gap-3 bg-[var(--bg-elevated)] rounded-b-xl" style={{ borderColor: 'var(--border)' }}>
              <button onClick={() => setShowCreateModal(false)} className="btn btn-ghost">Cancel</button>
              <button onClick={() => setShowCreateModal(false)} className="btn btn-primary">Create Course</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
