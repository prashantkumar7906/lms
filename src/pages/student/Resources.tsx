import React, { useState } from 'react';
import { Search, FileText, FileCode, FileSpreadsheet, FileArchive, Download, Filter, FolderOpen } from 'lucide-react';
import { RESOURCES } from '../../data/mockData';

export default function StudentResources() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedCourse, setSelectedCourse] = useState('All');

  const categories = ['All', 'Reference Material', 'Lecture Notes', 'Assignments', 'Code', 'Videos'];

  const getFileIcon = (type: string) => {
    switch(type) {
      case 'pdf': return <FileText size={18} color="#f87171" />;
      case 'zip': return <FileArchive size={18} color="#4ade80" />;
      case 'code':
      case 'py': return <FileCode size={18} color="#60a5fa" />;
      default: return <FileText size={18} color="#a6aba3" />;
    }
  };

  const filteredResources = RESOURCES.filter(r => {
    const matchesSearch = r.title.toLowerCase().includes(searchTerm.toLowerCase()) || r.course.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || r.category === activeCategory;
    const matchesCourse = selectedCourse === 'All' || r.course === selectedCourse;
    return matchesSearch && matchesCategory && matchesCourse;
  });

  return (
    <div className="animate-fade-in flex flex-col gap-6 w-full max-w-7xl mx-auto pb-10">
      {/* ── Page Header ────────────────────────────────────────────── */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-display" style={{ color: 'var(--text-primary)' }}>Learning Resources & Downloads</h1>
          <p className="text-subhead" style={{ marginTop: 2 }}>Access official lecture slides, code repositories, cheat sheets, and course worksheets.</p>
        </div>
      </header>

      {/* ── Filter Bar ─────────────────────────────────────────────── */}
      <section className="card p-4 flex flex-col gap-3.5">
        <div className="flex flex-col md:flex-row gap-3 justify-between items-center">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
            <input 
              type="text" 
              placeholder="Search resource title or topic..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field w-full pl-9 text-xs"
            />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="input-field text-xs w-full md:w-56"
            >
              <option value="All">All Courses</option>
              <option value="Python Programming">Python Programming</option>
              <option value="Data Structures">Data Structures</option>
              <option value="OOP">OOP</option>
              <option value="DBMS">DBMS</option>
              <option value="Web Development">Web Development</option>
            </select>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pt-2 border-t border-[var(--border)]">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="btn btn-sm"
              style={{
                borderRadius: 'var(--radius-full)',
                padding: '4px 12px',
                fontSize: '0.75rem',
                background: activeCategory === cat ? 'var(--accent-green)' : 'var(--bg-elevated)',
                color: activeCategory === cat ? '#ffffff' : 'var(--text-secondary)',
                borderColor: activeCategory === cat ? 'var(--accent-green)' : 'var(--border)',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* ── Resources Data Table ───────────────────────────────────── */}
      <section className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Resource Name</th>
                <th>Course</th>
                <th>Category</th>
                <th>File Size</th>
                <th>Date Added</th>
                <th style={{ textAlign: 'right' }}>Download</th>
              </tr>
            </thead>
            <tbody>
              {filteredResources.map((resource) => (
                <tr key={resource.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="kpi-icon-container" style={{ width: 34, height: 34 }}>
                        {getFileIcon(resource.type)}
                      </div>
                      <div>
                        <div className="text-body font-medium text-[var(--text-primary)]">{resource.title}</div>
                        <div className="text-caption font-mono uppercase">{resource.type} file</div>
                      </div>
                    </div>
                  </td>
                  <td className="text-caption" style={{ color: 'var(--text-secondary)' }}>{resource.course}</td>
                  <td>
                    <span className="badge badge-grey">{resource.category}</span>
                  </td>
                  <td className="text-caption font-mono" style={{ color: 'var(--text-muted)' }}>{resource.size}</td>
                  <td className="text-caption" style={{ color: 'var(--text-muted)' }}>{resource.date}</td>
                  <td style={{ textAlign: 'right' }}>
                    <button
                      className="btn btn-ghost btn-sm"
                      style={{ padding: 6 }}
                      title="Download Resource"
                    >
                      <Download size={16} />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredResources.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-[var(--text-muted)]">
                    No resources found matching the selected filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
