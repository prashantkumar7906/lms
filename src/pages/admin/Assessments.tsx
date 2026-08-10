import { useState } from 'react';
import { Plus, X, FileText, Clock, CheckCircle } from 'lucide-react';
import { ASSESSMENTS } from '../../data/mockAssessments';
import { ADMIN_STUDENTS } from '../../data/mockData';

export function AdminAssessments() {
  const [activeTab, setActiveTab] = useState<'list' | 'results'>('list');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const tabs: { id: 'list' | 'results'; label: string }[] = [
    { id: 'list', label: 'Assessment List' },
    { id: 'results', label: 'Results' },
  ];

  const mockResults = [
    { student: 'Prashant Kumar', id: 'STU001', assessment: 'Python Fundamentals', score: 84, passed: true, date: '2026-07-28' },
    { student: 'Aman Sharma', id: 'STU002', assessment: 'Python Fundamentals', score: 71, passed: true, date: '2026-07-28' },
    { student: 'Rahul Verma', id: 'STU003', assessment: 'Python Fundamentals', score: 55, passed: false, date: '2026-07-29' },
    { student: 'Ananya Singh', id: 'STU004', assessment: 'Trees & Graphs', score: 88, passed: true, date: '2026-08-02' },
    { student: 'Neha Patel', id: 'STU005', assessment: 'OOP Principles', score: 76, passed: true, date: '2026-08-05' },
  ];

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 className="text-title" style={{ color: 'var(--text-primary)' }}>Assessments</h1>
          <p className="text-body" style={{ color: 'var(--text-secondary)', marginTop: 4 }}>Manage assessments and review student results</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="btn btn-primary">
          <Plus size={16} /> Create Assessment
        </button>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, borderBottom: '1px solid var(--border)', paddingBottom: 0 }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="btn btn-ghost"
            style={{
              borderRadius: 0,
              borderBottom: activeTab === tab.id ? '2px solid var(--accent-green)' : '2px solid transparent',
              color: activeTab === tab.id ? 'var(--text-primary)' : 'var(--text-secondary)',
              paddingBottom: 12,
              fontWeight: activeTab === tab.id ? 600 : 400,
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Assessment List */}
      {activeTab === 'list' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
          {ASSESSMENTS.map(a => (
            <div key={a.id} className="card" style={{ padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                <div>
                  <div className="text-body" style={{ color: 'var(--text-muted)', fontWeight: 500 }}>{a.courseCode}</div>
                  <div className="text-subhead" style={{ color: 'var(--text-primary)', fontWeight: 600, marginTop: 2 }}>{a.title}</div>
                </div>
                <span className={a.status === 'completed' ? 'badge badge-green' : 'badge badge-blue'}>
                  {a.status}
                </span>
              </div>

              <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--text-secondary)' }}>
                  <FileText size={13} /> <span className="text-caption">{a.totalQuestions} questions</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--text-secondary)' }}>
                  <Clock size={13} /> <span className="text-caption">{a.duration} min</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--text-secondary)' }}>
                  <CheckCircle size={13} /> <span className="text-caption">Pass: {a.passingScore}%</span>
                </div>
              </div>

              {a.score && (
                <div style={{ marginBottom: 12, padding: '8px 12px', background: 'rgba(57,168,65,0.08)', borderRadius: 8 }}>
                  <span className="text-caption" style={{ color: 'var(--text-muted)' }}>Avg Score: </span>
                  <span className="text-body" style={{ color: 'var(--accent-green)', fontWeight: 700 }}>{a.score}%</span>
                </div>
              )}

              <div style={{ display: 'flex', gap: 8, paddingTop: 12, borderTop: '1px solid var(--border)' }}>
                <button className="btn btn-secondary btn-sm" style={{ flex: 1 }}>Edit</button>
                <button className="btn btn-ghost btn-sm" style={{ flex: 1 }} onClick={() => setActiveTab('results')}>Results</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Results table */}
      {activeTab === 'results' && (
        <div className="card" style={{ overflow: 'hidden' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Assessment</th>
                <th>Score</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {mockResults.map((r, i) => (
                <tr key={i}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'rgba(57,168,65,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-green)' }}>
                        {r.student.split(' ').map(w => w[0]).join('')}
                      </div>
                      <div>
                        <div className="text-body" style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{r.student}</div>
                        <div className="text-caption" style={{ color: 'var(--text-muted)' }}>{r.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="text-body" style={{ color: 'var(--text-secondary)' }}>{r.assessment}</td>
                  <td className="text-body" style={{ color: r.passed ? 'var(--accent-green)' : '#f87171', fontWeight: 600 }}>{r.score}%</td>
                  <td><span className={r.passed ? 'badge badge-green' : 'badge badge-red'}>{r.passed ? 'Passed' : 'Failed'}</span></td>
                  <td className="text-body" style={{ color: 'var(--text-muted)' }}>{r.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Create modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()} style={{ padding: 28 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h2 className="text-heading" style={{ color: 'var(--text-primary)' }}>Create Assessment</h2>
              <button className="btn btn-ghost btn-sm" onClick={() => setIsModalOpen(false)} style={{ padding: 6 }}><X size={16} /></button>
            </div>
            <form onSubmit={e => { e.preventDefault(); setIsModalOpen(false); }} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <label className="text-label" style={{ color: 'var(--text-secondary)', display: 'block', marginBottom: 6 }}>Assessment Title</label>
                <input className="input-field" placeholder="e.g. Python Fundamentals Quiz" required />
              </div>
              <div>
                <label className="text-label" style={{ color: 'var(--text-secondary)', display: 'block', marginBottom: 6 }}>Course</label>
                <select className="input-field">
                  <option value="">Select course...</option>
                  <option>Python Programming</option>
                  <option>Data Structures & Algorithms</option>
                  <option>OOP</option>
                  <option>DBMS</option>
                </select>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label className="text-label" style={{ color: 'var(--text-secondary)', display: 'block', marginBottom: 6 }}>Questions</label>
                  <input className="input-field" type="number" defaultValue={20} min={1} required />
                </div>
                <div>
                  <label className="text-label" style={{ color: 'var(--text-secondary)', display: 'block', marginBottom: 6 }}>Duration (min)</label>
                  <input className="input-field" type="number" defaultValue={30} min={5} required />
                </div>
                <div>
                  <label className="text-label" style={{ color: 'var(--text-secondary)', display: 'block', marginBottom: 6 }}>Passing Score (%)</label>
                  <input className="input-field" type="number" defaultValue={60} min={1} max={100} required />
                </div>
                <div>
                  <label className="text-label" style={{ color: 'var(--text-secondary)', display: 'block', marginBottom: 6 }}>Max Attempts</label>
                  <input className="input-field" type="number" defaultValue={2} min={1} required />
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', paddingTop: 8 }}>
                <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Create Assessment</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
