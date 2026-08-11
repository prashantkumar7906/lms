import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, LayoutGrid, List, BookOpen, ChevronRight, CheckCircle2, Clock, Terminal, ArrowRight } from 'lucide-react';
import { COURSES } from '../../data/mockCourses';

export default function StudentCourses() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories = ['All', 'Programming', 'Computer Science', 'Databases', 'Web', 'Networking'];
  const statuses = ['All', 'Active', 'Completed'];

  const filteredCourses = COURSES.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) || course.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || course.category === categoryFilter;
    const matchesStatus = statusFilter === 'All' || (statusFilter === 'Active' ? course.status === 'active' : course.status === 'completed');
    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="animate-fade-in flex flex-col gap-6 w-full max-w-7xl mx-auto">
      {/* ── Page Header ────────────────────────────────────────────── */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-display" style={{ color: 'var(--text-primary)' }}>My Courses</h1>
            <span className="badge badge-green">{filteredCourses.length} Enrolled</span>
          </div>
          <p className="text-subhead" style={{ marginTop: 2 }}>
            Continue building your skills and earn accredited certificates.
          </p>
        </div>
      </header>

      {/* ── Filters & Controls Bar ─────────────────────────────────── */}
      <section className="card p-4 flex flex-col gap-4">
        <div className="flex flex-col md:flex-row gap-3 justify-between items-center">
          {/* Search */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
            <input 
              type="text" 
              placeholder="Search course title or code..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field w-full pl-9"
              style={{ fontSize: '0.8125rem' }}
            />
          </div>

          {/* View toggle & Status Filter */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
            <div className="flex gap-1 p-1 bg-[var(--bg-elevated)] rounded-lg border border-[var(--border)]">
              {statuses.map(status => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className="btn btn-ghost btn-sm"
                  style={{
                    padding: '4px 12px',
                    fontSize: '0.75rem',
                    borderRadius: 6,
                    background: statusFilter === status ? 'var(--bg-surface)' : 'transparent',
                    color: statusFilter === status ? 'var(--text-primary)' : 'var(--text-muted)',
                    boxShadow: statusFilter === status ? 'var(--shadow-card)' : 'none',
                  }}
                >
                  {status}
                </button>
              ))}
            </div>

            <div className="flex bg-[var(--bg-elevated)] p-1 rounded-lg border border-[var(--border)]">
              <button 
                onClick={() => setViewMode('grid')}
                className="btn btn-ghost btn-sm"
                style={{
                  padding: 6,
                  borderRadius: 6,
                  background: viewMode === 'grid' ? 'var(--bg-surface)' : 'transparent',
                  color: viewMode === 'grid' ? 'var(--text-primary)' : 'var(--text-muted)',
                }}
                title="Grid View"
              >
                <LayoutGrid size={15} />
              </button>
              <button 
                onClick={() => setViewMode('list')}
                className="btn btn-ghost btn-sm"
                style={{
                  padding: 6,
                  borderRadius: 6,
                  background: viewMode === 'list' ? 'var(--bg-surface)' : 'transparent',
                  color: viewMode === 'list' ? 'var(--text-primary)' : 'var(--text-muted)',
                }}
                title="List View"
              >
                <List size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter Chips */}
        <div className="flex gap-2 overflow-x-auto pt-2 border-t border-[var(--border)]">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className="btn btn-sm"
              style={{
                borderRadius: 'var(--radius-full)',
                padding: '4px 12px',
                fontSize: '0.75rem',
                background: categoryFilter === cat ? 'var(--accent-green)' : 'var(--bg-elevated)',
                color: categoryFilter === cat ? '#ffffff' : 'var(--text-secondary)',
                borderColor: categoryFilter === cat ? 'var(--accent-green)' : 'var(--border)',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* ── Courses Grid / List ────────────────────────────────────── */}
      {filteredCourses.length > 0 ? (
        <section className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
          {filteredCourses.map(course => (
            <div
              key={course.id}
              className="card flex flex-col justify-between p-5 hover:border-[var(--border-light)] transition-all group"
            >
              <div>
                {/* Header tag */}
                <div className="flex justify-between items-start mb-3">
                  <span className="badge badge-grey font-mono" style={{ fontSize: '0.6875rem' }}>
                    {course.code}
                  </span>
                  <span className={course.status === 'completed' ? 'badge badge-green' : 'badge badge-blue'}>
                    {course.status === 'completed' ? 'Completed' : 'In Progress'}
                  </span>
                </div>

                <h3
                  className="text-heading group-hover:text-[var(--accent-green)] transition-colors mb-1 line-clamp-1"
                  style={{ fontSize: '1.0625rem' }}
                >
                  {course.title}
                </h3>
                <p className="text-caption mb-3 line-clamp-2" style={{ lineHeight: 1.4 }}>
                  {course.description}
                </p>

                <div className="text-caption mb-4" style={{ color: 'var(--text-secondary)' }}>
                  Instructor: <strong style={{ color: 'var(--text-primary)' }}>{course.instructor}</strong>
                </div>
              </div>

              {/* Progress & Actions at bottom */}
              <div className="flex flex-col gap-3 pt-3 border-t border-[var(--border)]">
                <div className="flex justify-between text-caption">
                  <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{course.progress}% Completed</span>
                  <span style={{ color: 'var(--text-muted)' }}>{course.completedLessons}/{course.totalLessons} Lessons</span>
                </div>

                <div className="progress-track" style={{ height: 6 }}>
                  <div
                    className="progress-fill"
                    style={{
                      width: `${course.progress}%`,
                      backgroundColor: course.status === 'completed' ? 'var(--accent-green)' : 'var(--accent-green)',
                    }}
                  />
                </div>

                <div className="grid grid-cols-2 gap-2 mt-1">
                  <button 
                    onClick={() => navigate(`/student/courses/${course.id}`)}
                    className="btn btn-secondary btn-sm"
                  >
                    Overview
                  </button>
                  <button 
                    onClick={() => navigate(`/student/learning/${course.id}`)}
                    className={`btn btn-sm ${course.status === 'completed' ? 'btn-secondary' : 'btn-primary'}`}
                  >
                    {course.status === 'completed' ? 'Review' : 'Continue'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </section>
      ) : (
        <div className="card p-12 text-center flex flex-col items-center justify-center">
          <BookOpen size={36} color="var(--text-muted)" style={{ marginBottom: 12 }} />
          <h3 className="text-heading mb-1">No courses found</h3>
          <p className="text-body text-[var(--text-muted)]">Try adjusting your search query or category filters.</p>
        </div>
      )}
    </div>
  );
}
