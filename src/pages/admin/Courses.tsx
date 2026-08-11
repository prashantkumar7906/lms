import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, BookOpen, Users, Clock, Edit, MoreVertical, X, Check } from 'lucide-react';
import { COURSES } from '../../data/mockCourses';

export default function AdminCourses() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newCourse, setNewCourse] = useState({
    title: '',
    code: '',
    category: 'Programming',
    instructor: 'Dr. Angela Yu',
    description: '',
  });

  const filteredCourses = COURSES.filter(course => 
    course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.code.toLowerCase().includes(searchTerm.toLowerCase())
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
            <h1 className="text-display" style={{ color: 'var(--text-primary)' }}>Course Management</h1>
            <span className="badge badge-green">{COURSES.length} Courses</span>
          </div>
          <p className="text-subhead" style={{ marginTop: 2 }}>Create curriculums, organize modules, and monitor course enrollments.</p>
        </div>
        <button 
          onClick={() => setIsCreateModalOpen(true)}
          className="btn btn-primary btn-sm flex items-center gap-2"
        >
          <Plus size={16} /> Create Course
        </button>
      </header>

      {/* ── Search Bar ─────────────────────────────────────────────── */}
      <section className="card p-4">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
          <input 
            type="text" 
            placeholder="Search courses by title or code..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field w-full pl-9 text-xs"
          />
        </div>
      </section>

      {/* ── Courses Table ──────────────────────────────────────────── */}
      <section className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Course</th>
                <th>Code</th>
                <th>Category</th>
                <th>Instructor</th>
                <th>Lessons</th>
                <th>Avg Progress</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCourses.map(course => (
                <tr key={course.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: 8,
                          background: 'var(--bg-elevated)',
                          border: '1px solid var(--border)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '1rem',
                        }}
                      >
                        {course.icon || '📘'}
                      </div>
                      <div>
                        <div className="text-body font-semibold text-[var(--text-primary)]">{course.title}</div>
                        <div className="text-caption text-[var(--text-muted)]">{course.totalHours} Total Hours</div>
                      </div>
                    </div>
                  </td>
                  <td className="text-caption font-mono" style={{ color: 'var(--text-secondary)' }}>{course.code}</td>
                  <td>
                    <span className="badge badge-grey">{course.category}</span>
                  </td>
                  <td className="text-caption" style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{course.instructor}</td>
                  <td className="text-caption">{course.totalLessons} Lessons</td>
                  <td>
                    <div className="flex items-center gap-2" style={{ maxWidth: 120 }}>
                      <div className="progress-track" style={{ height: 5 }}>
                        <div className="progress-fill" style={{ width: `${course.progress}%` }} />
                      </div>
                      <span className="text-caption font-semibold">{course.progress}%</span>
                    </div>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button 
                      onClick={() => navigate(`/admin/courses/${course.id}`)}
                      className="btn btn-secondary btn-sm"
                      style={{ fontSize: '0.75rem', padding: '4px 10px' }}
                    >
                      <Edit size={13} /> Edit Syllabus
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Create Course Modal ─────────────────────────────────────── */}
      {isCreateModalOpen && (
        <div className="modal-overlay" onClick={() => setIsCreateModalOpen(false)}>
          <div className="modal-box p-6" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-start border-b border-[var(--border)] pb-4 mb-5">
              <h2 className="text-title" style={{ fontSize: '1.25rem' }}>Create New Course</h2>
              <button onClick={() => setIsCreateModalOpen(false)} className="btn btn-ghost btn-sm" style={{ padding: 4 }}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreate} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-label" style={{ color: 'var(--text-secondary)' }}>Course Title</label>
                <input 
                  type="text" 
                  placeholder="e.g. Advanced Microservices Architecture" 
                  value={newCourse.title}
                  onChange={e => setNewCourse({ ...newCourse, title: e.target.value })}
                  className="input-field"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-label" style={{ color: 'var(--text-secondary)' }}>Course Code</label>
                  <input 
                    type="text" 
                    placeholder="e.g. CS-401" 
                    value={newCourse.code}
                    onChange={e => setNewCourse({ ...newCourse, code: e.target.value })}
                    className="input-field font-mono"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-label" style={{ color: 'var(--text-secondary)' }}>Category</label>
                  <select 
                    value={newCourse.category}
                    onChange={e => setNewCourse({ ...newCourse, category: e.target.value })}
                    className="input-field"
                  >
                    <option value="Programming">Programming</option>
                    <option value="Computer Science">Computer Science</option>
                    <option value="Databases">Databases</option>
                    <option value="Web">Web Development</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-label" style={{ color: 'var(--text-secondary)' }}>Course Description</label>
                <textarea 
                  rows={3}
                  placeholder="Comprehensive syllabus overview..." 
                  value={newCourse.description}
                  onChange={e => setNewCourse({ ...newCourse, description: e.target.value })}
                  className="input-field resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[var(--border)] mt-2">
                <button type="button" onClick={() => setIsCreateModalOpen(false)} className="btn btn-ghost">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Create Course
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
