import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Clock, CheckCircle2, XCircle, ArrowLeft, ArrowRight, Check, 
  Trophy, Zap, Flame, Crown, Medal, ArrowUpRight, Sparkles
} from 'lucide-react';
import { ASSESSMENTS } from '../../data/mockAssessments';
import { LEADERBOARDS } from '../../data/mockData';
import type { LeaderboardEntry } from '../../data/mockData';

export default function QuizInterface() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const foundAssessment = ASSESSMENTS.find(a => a.id === id);
  const assessment = foundAssessment || ASSESSMENTS[0];

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [questionTimes, setQuestionTimes] = useState<Record<string, number>>({});
  const [questionStartTime, setQuestionStartTime] = useState<number>(Date.now());
  const [currentQuestionElapsed, setCurrentQuestionElapsed] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState(assessment.duration * 60);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeResultTab, setActiveResultTab] = useState<'summary' | 'leaderboard' | 'review'>('summary');

  useEffect(() => {
    if (isSubmitted) return;
    setQuestionStartTime(Date.now());
    const interval = setInterval(() => {
      setCurrentQuestionElapsed(Math.round((Date.now() - questionStartTime) / 100) / 10);
    }, 100);
    return () => clearInterval(interval);
  }, [currentQuestionIndex, isSubmitted]);

  useEffect(() => {
    if (isSubmitted) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isSubmitted]);

  const handleOptionSelect = (optionIndex: number) => {
    if (isSubmitted) return;
    const qId = assessment.questions[currentQuestionIndex]?.id || `q-${currentQuestionIndex}`;
    const elapsedSeconds = Math.max(0.5, Math.round(((Date.now() - questionStartTime) / 1000) * 10) / 10);

    setAnswers(prev => ({ ...prev, [qId]: optionIndex }));
    setQuestionTimes(prev => ({ ...prev, [qId]: prev[qId] || elapsedSeconds }));
  };

  const handleSubmit = () => {
    const qId = assessment.questions[currentQuestionIndex]?.id || `q-${currentQuestionIndex}`;
    if (!questionTimes[qId]) {
      const elapsed = Math.max(0.5, Math.round(((Date.now() - questionStartTime) / 1000) * 10) / 10);
      setQuestionTimes(prev => ({ ...prev, [qId]: elapsed }));
    }
    setIsSubmitted(true);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const totalQuestionsCount = assessment.questions?.length || 1;
  let correctCount = 0;
  let currentStreak = 0;
  let maxStreak = 0;
  let speedBonusTotal = 0;
  let totalTimeSeconds = 0;

  assessment.questions.forEach((q) => {
    const qId = q.id;
    const target = (q as any).correctIndex ?? (q as any).correct ?? 0;
    const isCorrect = answers[qId] === target;
    const timeSpent = questionTimes[qId] || 3.0;
    totalTimeSeconds += timeSpent;

    if (isCorrect) {
      correctCount++;
      currentStreak++;
      if (currentStreak > maxStreak) maxStreak = currentStreak;

      if (timeSpent < 2.5) {
        speedBonusTotal += 50;
      } else if (timeSpent < 3.5) {
        speedBonusTotal += 30;
      } else if (timeSpent < 5.0) {
        speedBonusTotal += 15;
      }
    } else {
      currentStreak = 0;
    }
  });

  const avgSpeedSeconds = Math.round((totalTimeSeconds / totalQuestionsCount) * 10) / 10;
  const accuracyPercentage = Math.round((correctCount / totalQuestionsCount) * 100);
  const basePoints = correctCount * 100;
  const streakBonusTotal = maxStreak >= 3 ? (maxStreak * 25) : 0;
  const totalXPScore = basePoints + speedBonusTotal + streakBonusTotal;
  const passed = accuracyPercentage >= (assessment.passingScore || 60);

  const speedBadge: LeaderboardEntry['speedBadge'] = 
    avgSpeedSeconds <= 2.5 ? '⚡ Lightning' :
    avgSpeedSeconds <= 3.5 ? '🚀 Blazing' :
    avgSpeedSeconds <= 5.0 ? '⏱️ Fast' : '🎯 Steady';

  const assessmentLeaderboard = LEADERBOARDS[assessment.id] || LEADERBOARDS['as-001'];
  const userRank = accuracyPercentage >= 95 ? (avgSpeedSeconds < 2.2 ? 1 : 2) : accuracyPercentage >= 85 ? 3 : 5;

  // ── Render Results View ──────────────────────────────────────────
  if (isSubmitted && activeResultTab !== 'review') {
    return (
      <div className="min-h-screen bg-[var(--bg-base)] flex flex-col p-4 md:p-8 animate-fade-in">
        <div style={{ maxWidth: 920, margin: '0 auto', width: '100%' }}>
          {/* Header Banner */}
          <div
            className="card p-8 text-center mb-6"
            style={{
              background: passed 
                ? 'linear-gradient(180deg, rgba(57,168,65,0.12) 0%, var(--bg-surface) 100%)'
                : 'linear-gradient(180deg, rgba(239,68,68,0.12) 0%, var(--bg-surface) 100%)',
              borderColor: passed ? 'rgba(57,168,65,0.3)' : 'rgba(239,68,68,0.3)',
            }}
          >
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: '50%',
                background: passed ? 'rgba(57,168,65,0.2)' : 'rgba(239,68,68,0.2)',
                border: passed ? '2px solid var(--accent-green)' : '2px solid var(--accent-red)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px',
              }}
            >
              {passed ? <Trophy size={32} color="var(--accent-green)" /> : <XCircle size={32} color="var(--accent-red)" />}
            </div>

            <div className="badge badge-grey mb-2">{assessment.courseCode} · {assessment.courseName}</div>
            <h1 className="text-display mb-2">
              {passed ? 'Assessment Completed & Ranked! 🎉' : 'Assessment Completed'}
            </h1>
            <p className="text-subhead max-w-md mx-auto mb-6">
              Your accuracy, response time, and streak multiplier have been recorded on the cohort leaderboard.
            </p>

            {/* Metrics Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto mb-6">
              <div className="kpi-card p-4 text-center">
                <div className="text-caption">Cohort Rank</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#eab308' }}>#{userRank}</div>
                <div className="text-caption">Top 5%</div>
              </div>
              <div className="kpi-card p-4 text-center">
                <div className="text-caption">Accuracy</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: passed ? 'var(--accent-green)' : 'var(--accent-red)' }}>{accuracyPercentage}%</div>
                <div className="text-caption">{correctCount}/{totalQuestionsCount} Correct</div>
              </div>
              <div className="kpi-card p-4 text-center">
                <div className="text-caption">Avg Swiftness</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--accent-blue)' }}>{avgSpeedSeconds}s</div>
                <div className="text-caption">{speedBadge}</div>
              </div>
              <div className="kpi-card p-4 text-center">
                <div className="text-caption">Total XP</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--accent-green)' }}>{totalXPScore.toLocaleString()}</div>
                <div className="text-caption">+{speedBonusTotal} Speed</div>
              </div>
            </div>

            {/* Tab Switches */}
            <div className="flex justify-center gap-3">
              <button
                onClick={() => setActiveResultTab('summary')}
                className={`btn btn-sm ${activeResultTab === 'summary' ? 'btn-primary' : 'btn-secondary'}`}
              >
                Points Breakdown
              </button>
              <button
                onClick={() => setActiveResultTab('leaderboard')}
                className={`btn btn-sm ${activeResultTab === 'leaderboard' ? 'btn-primary' : 'btn-secondary'}`}
              >
                <Trophy size={14} /> Live Leaderboard
              </button>
              <button
                onClick={() => setActiveResultTab('review')}
                className="btn btn-secondary btn-sm"
              >
                Review Answers
              </button>
            </div>
          </div>

          {/* Tab 1: Points Breakdown */}
          {activeResultTab === 'summary' && (
            <div className="card p-6 mb-6">
              <h2 className="text-heading mb-4">Score Mechanics Breakdown</h2>
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 size={18} color="var(--accent-green)" />
                    <div>
                      <div className="text-body font-semibold text-[var(--text-primary)]">Base Accuracy Points</div>
                      <div className="text-caption">{correctCount} correct questions × 100 pts</div>
                    </div>
                  </div>
                  <div className="text-body font-bold text-[var(--accent-green)]">+{basePoints} XP</div>
                </div>

                <div className="flex justify-between items-center p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                  <div className="flex items-center gap-3">
                    <Zap size={18} color="var(--accent-blue)" />
                    <div>
                      <div className="text-body font-semibold text-[var(--text-primary)]">Swiftness Speed Bonus</div>
                      <div className="text-caption">Avg {avgSpeedSeconds}s/question ({speedBadge})</div>
                    </div>
                  </div>
                  <div className="text-body font-bold text-[var(--accent-blue)]">+{speedBonusTotal} XP</div>
                </div>

                <div className="flex justify-between items-center p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                  <div className="flex items-center gap-3">
                    <Flame size={18} color="var(--accent-orange)" />
                    <div>
                      <div className="text-body font-semibold text-[var(--text-primary)]">Streak Multiplier</div>
                      <div className="text-caption">Max consecutive correct streak: {maxStreak}</div>
                    </div>
                  </div>
                  <div className="text-body font-bold text-[var(--accent-orange)]">+{streakBonusTotal} XP</div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Live Leaderboard */}
          {activeResultTab === 'leaderboard' && (
            <div className="card p-0 overflow-hidden mb-6">
              <div className="p-4 border-b border-[var(--border)] flex justify-between items-center">
                <div>
                  <h3 className="text-heading">{assessmentLeaderboard.title}</h3>
                  <p className="text-caption">Cohort top speed & accuracy rankings</p>
                </div>
                <button
                  onClick={() => navigate('/student/leaderboard')}
                  className="btn btn-secondary btn-sm"
                >
                  Full Arena <ArrowUpRight size={14} />
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Rank</th>
                      <th>Student</th>
                      <th>Accuracy</th>
                      <th>Avg Speed</th>
                      <th style={{ textAlign: 'right' }}>Total XP</th>
                    </tr>
                  </thead>
                  <tbody>
                    {assessmentLeaderboard.entries.slice(0, 5).map(e => (
                      <tr
                        key={e.studentId}
                        style={{
                          background: e.isCurrentUser ? 'rgba(57,168,65,0.08)' : undefined,
                          borderLeft: e.isCurrentUser ? '3px solid var(--accent-green)' : '3px solid transparent',
                        }}
                      >
                        <td>{e.rank === 1 ? '🥇 #1' : e.rank === 2 ? '🥈 #2' : e.rank === 3 ? '🥉 #3' : `#${e.rank}`}</td>
                        <td>
                          <div className="text-body font-medium text-[var(--text-primary)]">
                            {e.name} {e.isCurrentUser && <span className="badge badge-green" style={{ fontSize: '0.625rem', marginLeft: 4 }}>YOU</span>}
                          </div>
                        </td>
                        <td><span className="text-body font-semibold">{e.accuracy}%</span></td>
                        <td><span className="badge badge-green">{e.speedBadge} ({e.avgSpeedSeconds}s)</span></td>
                        <td style={{ textAlign: 'right', fontWeight: 700, color: 'var(--accent-green)' }}>
                          {e.totalScore.toLocaleString()} XP
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Action Navigation */}
          <div className="flex justify-center gap-3">
            <button className="btn btn-secondary" onClick={() => navigate('/student/assessments')}>
              Back to Assessments
            </button>
            <button className="btn btn-primary" onClick={() => navigate('/student/leaderboard')}>
              <Trophy size={16} /> Open Full Leaderboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Answer Review Mode ──────────────────────────────────────────
  if (isSubmitted && activeResultTab === 'review') {
    return (
      <div className="min-h-screen bg-[var(--bg-base)] flex flex-col p-4 md:p-8 animate-fade-in">
        <div style={{ maxWidth: 860, margin: '0 auto', width: '100%' }}>
          <div className="flex justify-between items-center mb-5">
            <div>
              <h1 className="text-heading">Answer Review & Speed Analysis</h1>
              <p className="text-caption">{assessment.title} · Overall Speed: {avgSpeedSeconds}s/question</p>
            </div>
            <button className="btn btn-primary btn-sm" onClick={() => setActiveResultTab('summary')}>
              Back to Summary
            </button>
          </div>

          <div className="flex flex-col gap-4">
            {assessment.questions.map((q, idx) => {
              const target = (q as any).correctIndex ?? (q as any).correct ?? 0;
              const selected = answers[q.id];
              const isCorrect = selected === target;
              const timeTaken = questionTimes[q.id] || 2.5;

              return (
                <div key={q.id} className="card p-5" style={{ borderLeft: isCorrect ? '4px solid var(--accent-green)' : '4px solid var(--accent-red)' }}>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-caption font-semibold">Question {idx + 1} of {assessment.questions.length}</span>
                    <div className="flex gap-2 items-center">
                      <span className="badge badge-grey">⏱️ {timeTaken}s</span>
                      <span className={isCorrect ? 'badge badge-green' : 'badge badge-red'}>
                        {isCorrect ? 'Correct (+100)' : 'Incorrect'}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-subhead text-[var(--text-primary)] mb-3">{q.text}</h3>

                  <div className="flex flex-col gap-2 mb-3">
                    {q.options.map((opt, optIdx) => {
                      const isOptionTarget = target === optIdx;
                      const isOptionSelected = selected === optIdx;

                      let optBg = 'var(--bg-elevated)';
                      let optBorder = 'var(--border)';
                      let optColor = 'var(--text-secondary)';

                      if (isOptionTarget) {
                        optBg = 'rgba(57,168,65,0.12)';
                        optBorder = 'var(--accent-green)';
                        optColor = 'var(--accent-green)';
                      } else if (isOptionSelected && !isCorrect) {
                        optBg = 'rgba(239,68,68,0.12)';
                        optBorder = 'var(--accent-red)';
                        optColor = 'var(--accent-red)';
                      }

                      return (
                        <div
                          key={optIdx}
                          className="p-3 rounded-lg border flex justify-between items-center text-sm"
                          style={{ background: optBg, borderColor: optBorder, color: optColor }}
                        >
                          <span>{opt}</span>
                          {isOptionTarget && <span className="text-xs font-bold">✓ Correct Answer</span>}
                          {isOptionSelected && !isCorrect && <span className="text-xs font-bold">✕ Your Pick</span>}
                        </div>
                      );
                    })}
                  </div>

                  {q.explanation && (
                    <div className="p-3 rounded-lg bg-[var(--bg-elevated)] text-caption">
                      <strong className="text-[var(--text-primary)]">Explanation: </strong> {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // ── Active Quiz Runner View ──────────────────────────────────────
  const currentQuestion = assessment.questions[currentQuestionIndex] || assessment.questions[0];

  return (
    <div className="min-h-screen bg-[var(--bg-base)] flex flex-col">
      {/* Runner Bar */}
      <header className="bg-[var(--bg-surface)] border-b px-6 py-4 flex justify-between items-center" style={{ borderColor: 'var(--border)' }}>
        <div>
          <div className="text-caption mb-0.5">{assessment.courseCode || 'Assessment'}</div>
          <h1 className="text-heading" style={{ fontSize: '1.0625rem' }}>{assessment.title}</h1>
        </div>

        <div className="flex items-center gap-4">
          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-caption font-semibold"
            style={{
              background: currentQuestionElapsed < 3.0 ? 'rgba(57,168,65,0.15)' : 'var(--bg-elevated)',
              border: currentQuestionElapsed < 3.0 ? '1px solid var(--accent-green)' : '1px solid var(--border)',
              color: currentQuestionElapsed < 3.0 ? 'var(--accent-green)' : 'var(--text-muted)',
            }}
          >
            <Zap size={14} />
            <span>{currentQuestionElapsed}s {currentQuestionElapsed < 3.0 ? '· ⚡ Swiftness Bonus' : ''}</span>
          </div>

          <div className="flex items-center gap-2 font-mono text-lg font-bold" style={{ color: timeLeft < 60 ? 'var(--accent-red)' : 'var(--accent-green)' }}>
            <Clock size={18} />
            {formatTime(timeLeft)}
          </div>
        </div>
      </header>

      {/* Main Question Area */}
      <main className="flex-1 max-w-4xl w-full mx-auto p-6 flex flex-col">
        {/* Number Navigation Dots */}
        <div className="flex justify-center gap-2 mb-6 flex-wrap">
          {assessment.questions.map((q, idx) => {
            const isAnswered = answers[q.id] !== undefined;
            const isCurrent = idx === currentQuestionIndex;

            let bgColor = 'var(--bg-elevated)';
            let borderColor = 'var(--border)';
            let textColor = 'var(--text-secondary)';

            if (isCurrent) {
              borderColor = 'var(--accent-green)';
              textColor = '#fff';
            } else if (isAnswered) {
              bgColor = 'rgba(57,168,65,0.15)';
              borderColor = 'var(--accent-green)';
              textColor = 'var(--accent-green)';
            }

            return (
              <button
                key={q.id}
                onClick={() => setCurrentQuestionIndex(idx)}
                className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold transition-all"
                style={{ backgroundColor: bgColor, border: `2px solid ${borderColor}`, color: textColor }}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        {/* Question Surface */}
        <div className="card p-8 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-3">
              <span className="text-caption font-semibold">Question {currentQuestionIndex + 1} of {assessment.questions.length}</span>
              <span className="badge badge-blue">100 Base XP + Speed Bonus</span>
            </div>

            <h2 className="text-heading mb-6" style={{ fontSize: '1.25rem', lineHeight: 1.4 }}>
              {currentQuestion.text}
            </h2>

            {/* Options */}
            <div className="space-y-3">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = answers[currentQuestion.id] === idx;

                return (
                  <div 
                    key={idx} 
                    className="p-4 rounded-xl border cursor-pointer transition-all flex items-center gap-3.5"
                    style={{
                      backgroundColor: isSelected ? 'rgba(57,168,65,0.1)' : 'var(--bg-elevated)',
                      borderColor: isSelected ? 'var(--accent-green)' : 'var(--border-light)',
                    }}
                    onClick={() => handleOptionSelect(idx)}
                  >
                    <div 
                      className="w-5 h-5 rounded-full border flex items-center justify-center flex-shrink-0"
                      style={{
                        borderColor: isSelected ? 'var(--accent-green)' : 'var(--text-muted)',
                        background: isSelected ? 'var(--accent-green)' : 'transparent',
                      }}
                    >
                      {isSelected && <div className="w-2 h-2 rounded-full bg-black" />}
                    </div>
                    <span className="text-body" style={{ color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)', fontWeight: isSelected ? 600 : 400 }}>
                      {opt}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Nav */}
          <div className="flex justify-between items-center mt-8 pt-5 border-t border-[var(--border)]">
            <button 
              className="btn btn-secondary btn-sm"
              disabled={currentQuestionIndex === 0}
              onClick={() => setCurrentQuestionIndex(prev => prev - 1)}
            >
              <ArrowLeft size={16} /> Previous
            </button>
            
            {currentQuestionIndex === assessment.questions.length - 1 ? (
              <button className="btn btn-primary btn-sm" onClick={handleSubmit}>
                <Check size={16} /> Submit Assessment
              </button>
            ) : (
              <button 
                className="btn btn-primary btn-sm"
                onClick={() => setCurrentQuestionIndex(prev => prev + 1)}
              >
                Next <ArrowRight size={16} />
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
