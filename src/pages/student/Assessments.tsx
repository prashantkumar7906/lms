import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, HelpCircle, Calendar, CheckCircle } from 'lucide-react';
import { ASSESSMENTS } from '../../data/mockAssessments';

export default function Assessments() {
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
    return 'var(--accent-red, #ef4444)';
  };

  const getUrgencyColor = (dueDate: string) => {
    const due = new Date(dueDate).getTime();
    const now = new Date().getTime();
    const diffDays = (due - now) / (1000 * 3600 * 24);
    if (diffDays < 0) return 'var(--accent-red, #ef4444)';
    if (diffDays <= 2) return 'var(--accent-orange)';
    return 'var(--accent-green)';
  };

  return (
    <div className="animate-fade-in p-6 max-w-7xl mx-auto space-y-6">
      <h1 className="text-display mb-2">Assessments</h1>
      
      <div className="flex gap-2 border-b" style={{ borderColor: 'var(--border)' }}>
        {['All', 'Upcoming', 'Completed', 'Missed'].map(tab => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-2 text-label transition-colors border-b-2 ${
              filter === tab 
                ? 'text-primary' 
                : 'text-secondary border-transparent hover:text-primary'
            }`}
            style={{ borderColor: filter === tab ? 'var(--accent-blue)' : 'transparent' }}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAssessments.map(assessment => (
          <div key={assessment.id} className="card p-6 flex flex-col justify-between delay-100">
            <div>
              <span className="badge badge-grey mb-3 inline-block">{assessment.courseCode}</span>
              <h3 className="text-title mb-4">{assessment.title}</h3>
              
              {assessment.status === 'completed' ? (
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-4xl font-bold" style={{ color: getScoreColor(assessment.score || 0) }}>
                    {assessment.score}%
                  </div>
                  <div className="text-sm text-secondary">
                    Passing: {assessment.passingScore}%<br />
                    Completed: {new Date(assessment.completedDate || '').toLocaleDateString()}
                  </div>
                </div>
              ) : (
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-secondary">
                    <HelpCircle size={16} />
                    <span>{assessment.totalQuestions} questions</span>
                  </div>
                  <div className="flex items-center gap-2 text-secondary">
                    <Clock size={16} />
                    <span>{assessment.duration} minutes</span>
                  </div>
                  <div className="flex items-center gap-2 font-medium" style={{ color: getUrgencyColor(assessment.dueDate) }}>
                    <Calendar size={16} />
                    <span>Due: {new Date(assessment.dueDate).toLocaleDateString()}</span>
                  </div>
                </div>
              )}
            </div>
            
            {assessment.status === 'completed' ? (
              <button className="btn btn-secondary w-full">View Result</button>
            ) : (
              <button 
                className="btn btn-primary w-full"
                onClick={() => navigate(`/student/quiz/${assessment.id}`)}
              >
                Start Assessment
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
