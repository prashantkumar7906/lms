import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, HelpCircle, Calendar, CheckCircle2, Trophy, ArrowRight, Zap } from 'lucide-react';
import { ASSESSMENTS } from '../../data/mockAssessments';

export default function StudentAssessments() {
  const [filter, setFilter] = useState('All');
  const navigate = useNavigate();

  const filteredAssessments = useMemo(() => {
    if (filter === 'All') return ASSESSMENTS;
    if (filter === 'Upcoming') return ASSESSMENTS.filter(a => a.status === 'upcoming');
    if (filter === 'Completed') return ASSESSMENTS.filter(a => a.status === 'completed');
    if (filter === 'Missed') return ASSESSMENTS.filter(a => a.status === 'missed');
    return ASSESSMENTS;
  }, [filter]);

  const getScoreColor = (score: number) => {
    if (score >= 70) return 'var(--accent-green)';
    if (score >= 60) return 'var(--accent-orange)';
    return 'var(--accent-red)';
  };

  const getUrgencyColor = (dueDate: string) => {
    const due = new Date(dueDate).getTime();
    const now = new Date().getTime();
    const diffDays = (due - now) / (1000 * 3600 * 24);
    if (diffDays < 0) return 'var(--accent-red)';
    if (diffDays <= 2) return 'var(--accent-orange)';
    return 'var(--accent-green)';
  };

  return (
    <div className="animate-fade-in flex flex-col gap-6 w-full max-w-7xl mx-auto">
      {/* ── Page Header ────────────────────────────────────────────── */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-display" style={{ color: 'var(--text-primary)' }}>Assessments & Quizzes</h1>
          <p className="text-subhead" style={{ marginTop: 2 }}>
            Real-time knowledge checks, timed exam simulations, and cohort swiftness rankings.
          </p>
        </div>
        <button
          onClick={() => navigate('/student/leaderboard')}
          className="btn btn-secondary btn-sm"
          style={{ display: 'flex', alignItems: 'center', gap: 6 }}
        >
          <Trophy size={15} color="var(--accent-green)" />
          <span>View Speed Arena</span>
        </button>
      </header>

      {/* ── Status Tabs ────────────────────────────────────────────── */}
      <div className="flex gap-2 border-b border-[var(--border)] overflow-x-auto">
        {['All', 'Upcoming', 'Completed', 'Missed'].map(tab => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className="btn btn-ghost"
            style={{
              borderRadius: 0,
              padding: '10px 18px',
              borderBottom: filter === tab ? '2px solid var(--accent-green)' : '2px solid transparent',
              color: filter === tab ? 'var(--text-primary)' : 'var(--text-muted)',
              fontWeight: filter === tab ? 600 : 400,
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* ── Assessments Card Grid ──────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAssessments.map(assessment => (
          <div
            key={assessment.id}
            className="card flex flex-col justify-between hover:border-[var(--border-light)] transition-all group"
          >
            <div>
              <div className="flex justify-between items-start mb-3">
                <span className="badge badge-grey font-mono">{assessment.courseCode}</span>
                <span className={assessment.status === 'completed' ? 'badge badge-green' : 'badge badge-blue'}>
                  {assessment.status === 'completed' ? 'Completed' : 'Upcoming'}
                </span>
              </div>

              <h3 className="text-heading group-hover:text-[var(--accent-green)] transition-colors mb-4">
                {assessment.title}
              </h3>

              {assessment.status === 'completed' ? (
                <div className="p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] flex items-center justify-between mb-4">
                  <div>
                    <div className="text-caption" style={{ color: 'var(--text-muted)' }}>Score Recorded</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 800, color: getScoreColor(assessment.score || 0) }}>
                      {assessment.score}%
                    </div>
                  </div>
                  <div className="text-right text-caption" style={{ color: 'var(--text-muted)' }}>
                    Passing: {assessment.passingScore}%<br />
                    <span style={{ color: 'var(--accent-green)' }}>✓ Passed</span>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-2 mb-5">
                  <div className="flex items-center gap-2 text-caption" style={{ color: 'var(--text-secondary)' }}>
                    <HelpCircle size={14} color="var(--text-muted)" />
                    <span>{assessment.totalQuestions} Questions</span>
                  </div>
                  <div className="flex items-center gap-2 text-caption" style={{ color: 'var(--text-secondary)' }}>
                    <Clock size={14} color="var(--text-muted)" />
                    <span>{assessment.duration} Minutes Duration</span>
                  </div>
                  <div className="flex items-center gap-2 text-caption" style={{ color: getUrgencyColor(assessment.dueDate), fontWeight: 500 }}>
                    <Calendar size={14} />
                    <span>Due {new Date(assessment.dueDate).toLocaleDateString()}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-[var(--border)]">
              {assessment.status === 'completed' ? (
                <button
                  className="btn btn-secondary btn-sm w-full"
                  onClick={() => navigate(`/student/assessments/${assessment.id}/quiz`)}
                >
                  Review Breakdown & Rank
                </button>
              ) : (
                <button 
                  className="btn btn-primary btn-sm w-full"
                  onClick={() => navigate(`/student/assessments/${assessment.id}/quiz`)}
                >
                  <span>Start Assessment</span>
                  <ArrowRight size={14} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
