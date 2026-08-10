import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Clock, CheckCircle, XCircle, ArrowLeft, ArrowRight, Check, 
  Trophy, Zap, Flame, Crown, Medal, ArrowUpRight, Sparkles, RotateCcw
} from 'lucide-react';
import { ASSESSMENTS } from '../../data/mockAssessments';
import { LEADERBOARDS } from '../../data/mockData';
import type { LeaderboardEntry } from '../../data/mockData';

export function QuizInterface() {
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

  // Question timer for live swiftness feedback
  useEffect(() => {
    if (isSubmitted) return;
    setQuestionStartTime(Date.now());
    const interval = setInterval(() => {
      setCurrentQuestionElapsed(Math.round((Date.now() - questionStartTime) / 100) / 10);
    }, 100);
    return () => clearInterval(interval);
  }, [currentQuestionIndex, isSubmitted]);

  // Main countdown timer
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
    // Record time for last question if not set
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

  // ── Calculation of Score, Swiftness, and Points ──────────────────
  const totalQuestionsCount = assessment.questions?.length || 1;
  let correctCount = 0;
  let currentStreak = 0;
  let maxStreak = 0;
  let speedBonusTotal = 0;
  let totalTimeSeconds = 0;

  assessment.questions.forEach((q, idx) => {
    const qId = q.id;
    const target = (q as any).correctIndex ?? (q as any).correct ?? 0;
    const isCorrect = answers[qId] === target;
    const timeSpent = questionTimes[qId] || 3.0;
    totalTimeSeconds += timeSpent;

    if (isCorrect) {
      correctCount++;
      currentStreak++;
      if (currentStreak > maxStreak) maxStreak = currentStreak;

      // Swiftness bonus based on speed
      if (timeSpent < 2.5) {
        speedBonusTotal += 50; // Lightning
      } else if (timeSpent < 3.5) {
        speedBonusTotal += 30; // Blazing
      } else if (timeSpent < 5.0) {
        speedBonusTotal += 15; // Fast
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

  // Live leaderboard compilation
  const assessmentLeaderboard = LEADERBOARDS[assessment.id] || LEADERBOARDS['as-001'];
  const userRank = accuracyPercentage >= 95 ? (avgSpeedSeconds < 2.2 ? 1 : 2) : accuracyPercentage >= 85 ? 3 : 5;

  // ── Render Results View ──────────────────────────────────────────
  if (isSubmitted && activeResultTab !== 'review') {
    return (
      <div className="min-h-screen bg-[var(--bg-base)] flex flex-col p-4 md:p-8 animate-fade-in">
        <div style={{ maxWidth: 960, margin: '0 auto', width: '100%' }}>
          {/* Header Banner */}
          <div className="card" style={{
            padding: '32px 28px',
            textAlign: 'center',
            marginBottom: 24,
            background: passed 
              ? 'linear-gradient(180deg, rgba(57,168,65,0.12) 0%, var(--bg-surface) 100%)'
              : 'linear-gradient(180deg, rgba(239,68,68,0.12) 0%, var(--bg-surface) 100%)',
            border: passed ? '1px solid rgba(57,168,65,0.3)' : '1px solid rgba(239,68,68,0.3)',
          }}>
            <div style={{
              width: 72, height: 72, borderRadius: '50%',
              background: passed ? 'rgba(57,168,65,0.2)' : 'rgba(239,68,68,0.2)',
              border: passed ? '2px solid var(--accent-green)' : '2px solid var(--accent-red, #ef4444)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 16px',
            }}>
              {passed ? <Trophy size={36} color="var(--accent-green)" /> : <XCircle size={36} color="#ef4444" />}
            </div>

            <div className="badge badge-grey" style={{ marginBottom: 8 }}>{assessment.courseCode} · {assessment.courseName}</div>
            <h1 className="text-display" style={{ color: 'var(--text-primary)', marginBottom: 6 }}>
              {passed ? 'Quiz Completed & Ranked! 🎉' : 'Assessment Completed'}
            </h1>
            <p className="text-body" style={{ color: 'var(--text-secondary)', maxWidth: 500, margin: '0 auto 24px' }}>
              Your accuracy and answer swiftness have been recorded on the cohort leaderboard.
            </p>

            {/* Core Metrics Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: 16,
              maxWidth: 820,
              margin: '0 auto 24px',
            }}>
              {/* Leaderboard Rank */}
              <div className="card" style={{ padding: '16px 20px', background: 'var(--bg-elevated)', border: '1px solid rgba(234,179,8,0.3)' }}>
                <div className="text-caption" style={{ color: 'var(--text-muted)' }}>Cohort Position</div>
                <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#eab308', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                  <Crown size={22} /> #{userRank}
                </div>
                <div className="text-caption" style={{ color: 'var(--text-secondary)' }}>Top 5% of cohort</div>
              </div>

              {/* Accuracy */}
              <div className="card" style={{ padding: '16px 20px', background: 'var(--bg-elevated)' }}>
                <div className="text-caption" style={{ color: 'var(--text-muted)' }}>Accuracy</div>
                <div style={{ fontSize: '1.75rem', fontWeight: 800, color: passed ? 'var(--accent-green)' : '#ef4444' }}>
                  {accuracyPercentage}%
                </div>
                <div className="text-caption" style={{ color: 'var(--text-secondary)' }}>{correctCount}/{totalQuestionsCount} Correct</div>
              </div>

              {/* Swiftness */}
              <div className="card" style={{ padding: '16px 20px', background: 'var(--bg-elevated)' }}>
                <div className="text-caption" style={{ color: 'var(--text-muted)' }}>Avg Swiftness</div>
                <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--accent-blue)' }}>
                  {avgSpeedSeconds}s
                </div>
                <div className="text-caption" style={{ color: 'var(--accent-green)', fontWeight: 600 }}>{speedBadge}</div>
              </div>

              {/* Total XP Points */}
              <div className="card" style={{ padding: '16px 20px', background: 'var(--bg-elevated)', border: '1px solid rgba(57,168,65,0.3)' }}>
                <div className="text-caption" style={{ color: 'var(--text-muted)' }}>Total Score</div>
                <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--accent-green)' }}>
                  {totalXPScore.toLocaleString()} XP
                </div>
                <div className="text-caption" style={{ color: 'var(--text-secondary)' }}>Speed Bonus: +{speedBonusTotal}</div>
              </div>
            </div>

            {/* Tab Navigation */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
              <button
                onClick={() => setActiveResultTab('summary')}
                className="btn btn-sm"
                style={{
                  background: activeResultTab === 'summary' ? 'var(--accent-green)' : 'var(--bg-elevated)',
                  color: activeResultTab === 'summary' ? '#fff' : 'var(--text-secondary)',
                }}
              >
                Points Breakdown
              </button>
              <button
                onClick={() => setActiveResultTab('leaderboard')}
                className="btn btn-sm"
                style={{
                  background: activeResultTab === 'leaderboard' ? 'var(--accent-green)' : 'var(--bg-elevated)',
                  color: activeResultTab === 'leaderboard' ? '#fff' : 'var(--text-secondary)',
                }}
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
            <div className="card animate-fade-in" style={{ padding: 24, marginBottom: 24 }}>
              <h2 className="text-heading" style={{ color: 'var(--text-primary)', marginBottom: 16 }}>Swiftness & Score Mechanics</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 16px', background: 'var(--bg-elevated)', borderRadius: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <CheckCircle size={18} color="var(--accent-green)" />
                    <div>
                      <div className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Base Accuracy Points</div>
                      <div className="text-caption" style={{ color: 'var(--text-muted)' }}>{correctCount} correct questions × 100 pts</div>
                    </div>
                  </div>
                  <div className="text-body" style={{ fontWeight: 700, color: 'var(--accent-green)' }}>+{basePoints} XP</div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 16px', background: 'var(--bg-elevated)', borderRadius: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Zap size={18} color="var(--accent-blue)" />
                    <div>
                      <div className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Swiftness Speed Bonus</div>
                      <div className="text-caption" style={{ color: 'var(--text-muted)' }}>Avg {avgSpeedSeconds}s/question ({speedBadge})</div>
                    </div>
                  </div>
                  <div className="text-body" style={{ fontWeight: 700, color: 'var(--accent-blue)' }}>+{speedBonusTotal} XP</div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 16px', background: 'var(--bg-elevated)', borderRadius: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Flame size={18} color="var(--accent-orange)" />
                    <div>
                      <div className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Streak Multiplier</div>
                      <div className="text-caption" style={{ color: 'var(--text-muted)' }}>Max consecutive correct streak: {maxStreak}</div>
                    </div>
                  </div>
                  <div className="text-body" style={{ fontWeight: 700, color: 'var(--accent-orange)' }}>+{streakBonusTotal} XP</div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Live Leaderboard */}
          {activeResultTab === 'leaderboard' && (
            <div className="card animate-fade-in" style={{ padding: 0, overflow: 'hidden', marginBottom: 24 }}>
              <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div className="text-heading" style={{ color: 'var(--text-primary)' }}>{assessmentLeaderboard.title}</div>
                  <div className="text-caption" style={{ color: 'var(--text-muted)' }}>Cohort Top Speed & Accuracy Rankings</div>
                </div>
                <button
                  onClick={() => navigate('/student/leaderboard')}
                  className="btn btn-secondary btn-sm"
                  style={{ display: 'flex', alignItems: 'center', gap: 6 }}
                >
                  Full Arena <ArrowUpRight size={14} />
                </button>
              </div>

              <div style={{ overflowX: 'auto' }}>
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
                    {assessmentLeaderboard.entries.slice(0, 6).map(e => (
                      <tr
                        key={e.studentId}
                        style={{
                          background: e.isCurrentUser ? 'rgba(57,168,65,0.1)' : undefined,
                          borderLeft: e.isCurrentUser ? '3px solid var(--accent-green)' : '3px solid transparent',
                        }}
                      >
                        <td>
                          {e.rank === 1 ? '🥇 #1' : e.rank === 2 ? '🥈 #2' : e.rank === 3 ? '🥉 #3' : `#${e.rank}`}
                        </td>
                        <td>
                          <div className="text-body" style={{ fontWeight: e.isCurrentUser ? 700 : 500, color: 'var(--text-primary)' }}>
                            {e.name} {e.isCurrentUser && <span className="badge badge-green" style={{ fontSize: '0.65rem', marginLeft: 4 }}>YOU</span>}
                          </div>
                        </td>
                        <td>
                          <span className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{e.accuracy}%</span>
                        </td>
                        <td>
                          <span className="badge badge-green" style={{ fontSize: '0.75rem' }}>{e.speedBadge} ({e.avgSpeedSeconds}s)</span>
                        </td>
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

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div>
              <h1 className="text-heading" style={{ color: 'var(--text-primary)' }}>Answer Review & Speed Analysis</h1>
              <p className="text-caption" style={{ color: 'var(--text-secondary)' }}>{assessment.title} · Overall Speed: {avgSpeedSeconds}s/question</p>
            </div>
            <button className="btn btn-primary btn-sm" onClick={() => setActiveResultTab('summary')}>
              Back to Score Summary
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {assessment.questions.map((q, idx) => {
              const target = (q as any).correctIndex ?? (q as any).correct ?? 0;
              const selected = answers[q.id];
              const isCorrect = selected === target;
              const timeTaken = questionTimes[q.id] || 2.5;

              return (
                <div key={q.id} className="card" style={{ padding: 20, borderLeft: isCorrect ? '4px solid var(--accent-green)' : '4px solid var(--accent-red, #ef4444)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <span className="text-caption" style={{ fontWeight: 600, color: 'var(--text-muted)' }}>Question {idx + 1} of {assessment.questions.length}</span>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <span className="badge" style={{ background: 'var(--bg-elevated)', color: 'var(--text-secondary)', fontSize: '0.75rem' }}>
                        ⏱️ {timeTaken}s taken
                      </span>
                      <span className={isCorrect ? 'badge badge-green' : 'badge badge-red'}>
                        {isCorrect ? 'Correct (+100)' : 'Incorrect'}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-subhead" style={{ color: 'var(--text-primary)', marginBottom: 14 }}>{q.text}</h3>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 14 }}>
                    {q.options.map((opt, optIdx) => {
                      const isOptionTarget = target === optIdx;
                      const isOptionSelected = selected === optIdx;

                      let optBg = 'var(--bg-base)';
                      let optBorder = 'var(--border)';
                      let optColor = 'var(--text-secondary)';

                      if (isOptionTarget) {
                        optBg = 'rgba(57,168,65,0.12)';
                        optBorder = 'var(--accent-green)';
                        optColor = 'var(--accent-green)';
                      } else if (isOptionSelected && !isCorrect) {
                        optBg = 'rgba(239,68,68,0.12)';
                        optBorder = '#ef4444';
                        optColor = '#ef4444';
                      }

                      return (
                        <div
                          key={optIdx}
                          style={{
                            padding: '10px 14px',
                            borderRadius: 8,
                            background: optBg,
                            border: `1px solid ${optBorder}`,
                            color: optColor,
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            fontSize: '0.875rem',
                          }}
                        >
                          <span>{opt}</span>
                          {isOptionTarget && <span style={{ fontWeight: 700, fontSize: '0.75rem' }}>✓ Correct Answer</span>}
                          {isOptionSelected && !isCorrect && <span style={{ fontWeight: 700, fontSize: '0.75rem' }}>✕ Your Pick</span>}
                        </div>
                      );
                    })}
                  </div>

                  {q.explanation && (
                    <div style={{ padding: '10px 14px', background: 'var(--bg-elevated)', borderRadius: 8, fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                      <strong style={{ color: 'var(--text-primary)' }}>Explanation: </strong> {q.explanation}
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
      {/* Top Runner Bar */}
      <header className="bg-[var(--bg-surface)] border-b px-6 py-4 flex justify-between items-center" style={{ borderColor: 'var(--border)' }}>
        <div>
          <div className="text-sm text-secondary mb-1">{(assessment as any).courseCode || (assessment as any).courseName || 'Assessment'}</div>
          <h1 className="text-title" style={{ color: 'var(--text-primary)' }}>{assessment.title}</h1>
        </div>

        {/* Live Swiftness Indicator & Countdown */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '6px 12px', borderRadius: 8,
            background: currentQuestionElapsed < 3.0 ? 'rgba(57,168,65,0.15)' : 'var(--bg-elevated)',
            border: currentQuestionElapsed < 3.0 ? '1px solid var(--accent-green)' : '1px solid var(--border)',
          }}>
            <Zap size={15} color={currentQuestionElapsed < 3.0 ? 'var(--accent-green)' : 'var(--text-muted)'} />
            <span style={{ fontSize: '0.8125rem', color: currentQuestionElapsed < 3.0 ? 'var(--accent-green)' : 'var(--text-muted)', fontWeight: 600 }}>
              {currentQuestionElapsed}s {currentQuestionElapsed < 3.0 ? '· ⚡ Swiftness Bonus' : ''}
            </span>
          </div>

          <div className="flex items-center gap-2 font-mono text-xl" style={{ color: timeLeft < 60 ? '#ef4444' : 'var(--accent-green)' }}>
            <Clock size={20} />
            {formatTime(timeLeft)}
          </div>
        </div>
      </header>

      {/* Main Question Area */}
      <main className="flex-1 max-w-4xl w-full mx-auto p-6 flex flex-col">
        {/* Number Dots */}
        <div className="flex justify-center gap-2 mb-8 flex-wrap">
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
              bgColor = 'rgba(57,168,65,0.2)';
              borderColor = 'var(--accent-green)';
              textColor = 'var(--accent-green)';
            }

            return (
              <button
                key={q.id}
                onClick={() => setCurrentQuestionIndex(idx)}
                className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all"
                style={{ backgroundColor: bgColor, border: `2px solid ${borderColor}`, color: textColor }}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        {/* Question Card */}
        <div className="card p-8 flex-1 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <span className="text-secondary font-medium">Question {currentQuestionIndex + 1} of {assessment.questions.length}</span>
            <span className="badge badge-blue">100 Base XP + Speed Bonus</span>
          </div>

          <h2 className="text-heading mb-8" style={{ color: 'var(--text-primary)', fontSize: '1.25rem' }}>
            {currentQuestion.text}
          </h2>
          
          {/* Options */}
          <div className="space-y-4 flex-1">
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = answers[currentQuestion.id] === idx;

              return (
                <div 
                  key={idx} 
                  className="p-4 rounded-xl border cursor-pointer transition-all flex items-center gap-4"
                  style={{
                    backgroundColor: isSelected ? 'rgba(57,168,65,0.1)' : 'var(--bg-base)',
                    borderColor: isSelected ? 'var(--accent-green)' : 'var(--border)',
                    boxShadow: isSelected ? '0 0 16px rgba(57,168,65,0.15)' : 'none',
                  }}
                  onClick={() => handleOptionSelect(idx)}
                >
                  <div 
                    className="w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0"
                    style={{
                      borderColor: isSelected ? 'var(--accent-green)' : 'var(--text-muted)',
                      background: isSelected ? 'var(--accent-green)' : 'transparent',
                    }}
                  >
                    {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-black" />}
                  </div>
                  <span className="text-body" style={{ color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)', fontWeight: isSelected ? 600 : 400 }}>
                    {opt}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Bottom Navigation */}
          <div className="flex justify-between items-center mt-8 pt-6 border-t" style={{ borderColor: 'var(--border)' }}>
            <button 
              className="btn btn-secondary flex items-center gap-2"
              disabled={currentQuestionIndex === 0}
              onClick={() => setCurrentQuestionIndex(prev => prev - 1)}
            >
              <ArrowLeft size={18} /> Previous
            </button>
            
            {currentQuestionIndex === assessment.questions.length - 1 ? (
              <button className="btn btn-primary flex items-center gap-2" onClick={handleSubmit}>
                <Check size={18} /> Submit & View Rank
              </button>
            ) : (
              <button 
                className="btn btn-primary flex items-center gap-2"
                onClick={() => setCurrentQuestionIndex(prev => prev + 1)}
              >
                Next <ArrowRight size={18} />
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default QuizInterface;
