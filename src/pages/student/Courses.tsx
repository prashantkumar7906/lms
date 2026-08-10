import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, LayoutGrid, List, Filter, BookOpen } from 'lucide-react';
import { COURSES } from '../../data/mockCourses';

export default function Courses() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories = ['All', 'Programming', 'Computer Science', 'Databases', 'Web', 'Networking'];
  const statuses = ['All', 'Active', 'Completed'];

  const filteredCourses = COURSES.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || course.category === categoryFilter;
    const matchesStatus = statusFilter === 'All' || course.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="animate-fade-in flex flex-col gap-6 w-full max-w-7xl mx-auto pb-10">
      <header className="flex flex-col gap-4 md:flex-row md:items-end justify-between">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3">
            <h1 className="text-display font-semibold text-[var(--text-primary)]">My Courses</h1>
            <span className="badge badge-blue">{filteredCourses.length}</span>
          </div>
          <p className="text-subhead text-[var(--text-secondary)]">Manage and track your enrolled courses.</p>
        </div>
      </header>

      {/* Filters */}
      <section className="card p-4 flex flex-col gap-4 delay-100">
        <div className="flex flex-col md:flex-row gap-4 justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-secondary)]" />
            <input 
              type="text" 
              placeholder="Search courses..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field w-full pl-9"
            />
          </div>
          <div className="flex items-center gap-2">
            <div className="flex bg-[var(--bg-elevated)] p-1 rounded-lg border border-[var(--border)]">
              <button 
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-md ${viewMode === 'grid' ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-md ${viewMode === 'list' ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4 justify-between border-t border-[var(--border)] pt-4">
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${categoryFilter === cat ? 'bg-[var(--accent-blue)] text-white' : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border)]'}`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            {statuses.map(status => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${statusFilter === status ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--text-secondary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-transparent'}`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Course Grid */}
      {filteredCourses.length > 0 ? (
        <section className={`delay-150 grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
          {filteredCourses.map(course => (
            <div key={course.id} className="card-elevated flex flex-col overflow-hidden p-0 group">
              <div className="h-24 bg-[var(--bg-elevated)] relative flex items-center justify-center border-b border-[var(--border)]">
                <BookOpen className="w-10 h-10 text-[var(--accent-blue)] opacity-50" />
                <div className="absolute top-3 right-3">
                  <span className={`badge ${course.status === 'completed' ? 'badge-green' : 'badge-blue'}`}>
                    {course.status}
                  </span>
                </div>
              </div>
              <div className="p-5 flex flex-col flex-1 gap-4">
                <div className="flex flex-col gap-1">
                  <span className="text-caption text-[var(--text-secondary)] font-mono">{course.code}</span>
                  <h3 className="text-title font-semibold group-hover:text-[var(--accent-blue)] transition-colors line-clamp-2">{course.title}</h3>
                  <p className="text-caption text-[var(--text-secondary)]">{course.instructor}</p>
                </div>
                
                <div className="mt-auto flex flex-col gap-2">
                  <div className="flex justify-between text-caption">
                    <span>{course.progress}% Completed</span>
                    <span>{course.completedLessons}/{course.totalLessons} Lessons</span>
                  </div>
                  <div className="w-full bg-[var(--bg-elevated)] h-1.5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${course.status === 'completed' ? 'bg-[var(--accent-green)]' : 'bg-[var(--accent-blue)]'}`} 
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <button 
                      onClick={() => navigate(`/student/courses/${course.id}`)}
                      className="btn btn-secondary flex-1"
                    >
                      View Details
                    </button>
                    <button 
                      onClick={() => navigate(`/student/learning/${course.id}`)}
                      className={`btn flex-1 ${course.status === 'completed' ? 'btn-ghost' : 'btn-primary'}`}
                    >
                      {course.status === 'completed' ? 'Review' : 'Continue'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </section>
      ) : (
        <div className="flex flex-col items-center justify-center p-12 card text-center delay-150">
          <BookOpen className="w-12 h-12 text-[var(--text-muted)] mb-4" />
          <h3 className="text-heading font-medium text-[var(--text-primary)] mb-2">No courses found</h3>
          <p className="text-body text-[var(--text-secondary)]">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
