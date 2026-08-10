import React, { useState } from 'react';
import { Search, FileText, File, FileArchive, FileVideo, Download, Filter } from 'lucide-react';

const MOCK_RESOURCES = [
  { id: 'r1', title: 'Python Basics Cheat Sheet', course: 'Python Programming', type: 'pdf', size: '2.4 MB', date: 'Oct 10' },
  { id: 'r2', title: 'Unit 3 Lecture Slides', course: 'Python Programming', type: 'ppt', size: '5.1 MB', date: 'Oct 12' },
  { id: 'r3', title: 'Data Structures Starter Code', course: 'Data Structures', type: 'zip', size: '1.2 MB', date: 'Sep 28' },
  { id: 'r4', title: 'HTML5 Semantic Tags Reference', course: 'Web Development', type: 'pdf', size: '800 KB', date: 'Sep 15' },
  { id: 'r5', title: 'Sorting Algorithms Explained', course: 'Data Structures', type: 'mp4', size: '45 MB', date: 'Oct 01' },
  { id: 'r6', title: 'Project Requirements Doc', course: 'Web Development', type: 'docx', size: '120 KB', date: 'Sep 20' },
];

export default function Resources() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  
  const categories = ['All', 'PDFs', 'Presentations', 'Code', 'Videos', 'Documents'];

  const getFileIcon = (type: string) => {
    switch(type) {
      case 'pdf': return <FileText className="w-6 h-6 text-red-400" />;
      case 'ppt': return <File className="w-6 h-6 text-orange-400" />;
      case 'zip': return <FileArchive className="w-6 h-6 text-green-400" />;
      case 'mp4': return <FileVideo className="w-6 h-6 text-purple-400" />;
      case 'docx': return <FileText className="w-6 h-6 text-blue-400" />;
      default: return <File className="w-6 h-6 text-gray-400" />;
    }
  };

  const filteredResources = MOCK_RESOURCES.filter(r => r.title.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="animate-fade-in flex flex-col gap-6 w-full max-w-7xl mx-auto pb-10">
      <header className="flex flex-col gap-4 md:flex-row md:items-end justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-display font-semibold text-[var(--text-primary)]">Resource Library</h1>
          <p className="text-subhead text-[var(--text-secondary)]">Access study materials, code snippets, and lecture notes.</p>
        </div>
      </header>

      <section className="card p-4 flex flex-col gap-4 delay-100">
        <div className="flex flex-col md:flex-row gap-4 justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-secondary)]" />
            <input 
              type="text" 
              placeholder="Search resources..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field w-full pl-9"
            />
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <Filter className="w-4 h-4 text-[var(--text-secondary)]" />
            <select className="input-field bg-[var(--bg-elevated)] text-sm w-full md:w-48">
              <option>All Courses</option>
              <option>Python Programming</option>
              <option>Data Structures</option>
              <option>Web Development</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${activeCategory === cat ? 'bg-[var(--accent-blue)] text-white' : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border)]'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <section className="card p-0 overflow-hidden delay-150">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[var(--bg-elevated)] border-b border-[var(--border)] text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                <th className="p-4 font-medium">Name</th>
                <th className="p-4 font-medium hidden md:table-cell">Course</th>
                <th className="p-4 font-medium hidden sm:table-cell">Size</th>
                <th className="p-4 font-medium hidden sm:table-cell">Date</th>
                <th className="p-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {filteredResources.map((resource) => (
                <tr key={resource.id} className="hover:bg-[var(--bg-elevated)]/50 transition-colors group">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-[var(--bg-elevated)] rounded-lg border border-[var(--border)]">
                        {getFileIcon(resource.type)}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] transition-colors">{resource.title}</span>
                        <span className="text-xs text-[var(--text-muted)] uppercase mt-0.5">{resource.type}</span>
                        {/* Mobile only info */}
                        <span className="text-xs text-[var(--text-secondary)] md:hidden mt-1">{resource.course} • {resource.size}</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 hidden md:table-cell text-sm text-[var(--text-secondary)]">{resource.course}</td>
                  <td className="p-4 hidden sm:table-cell text-sm text-[var(--text-secondary)]">{resource.size}</td>
                  <td className="p-4 hidden sm:table-cell text-sm text-[var(--text-secondary)]">{resource.date}</td>
                  <td className="p-4 text-right">
                    <button className="p-2 text-[var(--text-secondary)] hover:text-[var(--accent-blue)] hover:bg-[var(--accent-blue)]/10 rounded-lg transition-colors">
                      <Download className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredResources.length === 0 && (
             <div className="p-12 text-center text-[var(--text-secondary)]">No resources found matching your search.</div>
          )}
        </div>
      </section>
    </div>
  );
}
