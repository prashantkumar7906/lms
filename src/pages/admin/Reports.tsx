import React, { useState } from 'react';
import { Download, Calendar, Filter } from 'lucide-react';

export default function Reports() {
  const [activeTab, setActiveTab] = useState('student');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const handleExport = () => {
    alert('Report exported successfully!');
  };

  const tabs = [
    { id: 'student', label: 'Student Performance' },
    { id: 'course', label: 'Course Performance' },
    { id: 'assessment', label: 'Assessment Results' },
    { id: 'assignment', label: 'Assignment Submissions' },
    { id: 'completion', label: 'Completion Rates' }
  ];

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h1 className="text-heading text-2xl font-bold text-[var(--text-primary)]">Reports</h1>
        
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="flex items-center gap-2 bg-[var(--bg-elevated)] p-2 rounded-lg border border-[var(--border)]">
            <Calendar size={16} className="text-[var(--text-secondary)]" />
            <input 
              type="date" 
              value={dateFrom} 
              onChange={e => setDateFrom(e.target.value)}
              className="bg-transparent text-sm text-[var(--text-primary)] outline-none border-none"
            />
            <span className="text-[var(--text-secondary)]">-</span>
            <input 
              type="date" 
              value={dateTo} 
              onChange={e => setDateTo(e.target.value)}
              className="bg-transparent text-sm text-[var(--text-primary)] outline-none border-none"
            />
          </div>
          <button onClick={handleExport} className="btn btn-primary whitespace-nowrap">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid var(--border)', overflowX: 'auto' }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="btn btn-ghost"
            style={{
              borderRadius: 0,
              padding: '10px 14px',
              whiteSpace: 'nowrap',
              borderBottom: activeTab === tab.id ? '2px solid var(--accent-green)' : '2px solid transparent',
              color: activeTab === tab.id ? 'var(--text-primary)' : 'var(--text-secondary)',
              fontWeight: activeTab === tab.id ? 600 : 400,
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="card overflow-x-auto">
        <div className="p-4 border-b border-[var(--border-light)] flex justify-between items-center bg-[var(--bg-hover)]">
          <h3 className="font-bold text-[var(--text-primary)]">
            {tabs.find(t => t.id === activeTab)?.label} Data
          </h3>
          <button className="btn btn-ghost btn-sm text-[var(--text-secondary)]">
            <Filter className="w-4 h-4 mr-2" /> Filter
          </button>
        </div>
        
        <table className="data-table w-full text-left border-collapse">
          <thead>
            <tr>
              <th className="p-4 border-b border-[var(--border)] text-label text-[var(--text-secondary)]">Name/Title</th>
              <th className="p-4 border-b border-[var(--border)] text-label text-[var(--text-secondary)]">Metric 1</th>
              <th className="p-4 border-b border-[var(--border)] text-label text-[var(--text-secondary)]">Metric 2</th>
              <th className="p-4 border-b border-[var(--border)] text-label text-[var(--text-secondary)]">Trend</th>
            </tr>
          </thead>
          <tbody>
            {[1,2,3,4,5].map(item => (
              <tr key={item} className="border-b border-[var(--border-light)] hover:bg-[var(--bg-hover)]">
                <td className="p-4 font-medium text-[var(--text-primary)]">Sample Data {item}</td>
                <td className="p-4 text-[var(--text-secondary)]">8{item}%</td>
                <td className="p-4 text-[var(--text-secondary)]">12{item}</td>
                <td className="p-4"><span className="badge badge-green">+2.%</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
