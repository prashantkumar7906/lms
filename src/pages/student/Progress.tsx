import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { BookOpen, CheckCircle2, Clock, Award, TrendingUp, Sparkles } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { getChartTheme } from '../../theme/tokens';
import { progressApi, type DynamicProgressData } from '../../api/progress';
import { PERFORMANCE_OVER_TIME } from '../../data/mockData';

export default function StudentProgress() {
  const { theme } = useTheme();
  const [progressData, setProgressData] = useState<DynamicProgressData | null>(null);
  const chartTheme = getChartTheme(theme);

  useEffect(() => {
    let isMounted = true;
    progressApi.getStudentProgress()
      .then((data) => {
        if (isMounted && data) setProgressData(data);
      })
      .catch(() => {});
    return () => { isMounted = false; };
  }, []);

  const overallProgress = progressData?.overallProgress ?? 72;
  const completedLessons = progressData?.completedLessonsCount ?? 18;
  const totalLearningHours = progressData?.totalLearningHours ?? 42;
  const courseBreakdown = progressData?.courseBreakdown ?? [
    { courseId: 'CRS_01', courseTitle: 'Python Programming Masterclass', courseCode: 'MCA301', progressPercentage: 72, completedLessons: 18, totalLessons: 25, status: 'ACTIVE' as const },
    { courseId: 'CRS_02', courseTitle: 'Data Structures & Algorithms', courseCode: 'MCA302', progressPercentage: 70, completedLessons: 20, totalLessons: 28, status: 'ACTIVE' as const },
    { courseId: 'CRS_03', courseTitle: 'Object-Oriented Programming', courseCode: 'MCA303', progressPercentage: 75, completedLessons: 15, totalLessons: 20, status: 'ACTIVE' as const },
    { courseId: 'CRS_04', courseTitle: 'Database Management Systems', courseCode: 'MCA304', progressPercentage: 73, completedLessons: 16, totalLessons: 22, status: 'ACTIVE' as const },
    { courseId: 'CRS_05', courseTitle: 'Computer Networks & Protocols', courseCode: 'MCA306', progressPercentage: 100, completedLessons: 18, totalLessons: 18, status: 'COMPLETED' as const },
    { courseId: 'CRS_06', courseTitle: 'Full-Stack Web Development', courseCode: 'MCA308', progressPercentage: 33, completedLessons: 8, totalLessons: 24, status: 'ACTIVE' as const },
  ];

  const subjectProficiency = progressData?.subjectProficiency ?? [
    { subject: 'Python Fundamentals', score: 91, course: 'Python Programming' },
    { subject: 'Functions & Scope', score: 88, course: 'Python Programming' },
    { subject: 'Object-Oriented Design', score: 76, course: 'OOP' },
    { subject: 'Binary Trees & Graphs', score: 76, course: 'Data Structures' },
    { subject: 'SQL & Normalization', score: 79, course: 'DBMS' },
  ];

  return (
    <div className="animate-fade-in flex flex-col gap-6 w-full max-w-7xl mx-auto pb-10">
      {/* ── Header ─────────────────────────────────────────────────── */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-display" style={{ color: 'var(--text-primary)' }}>Academic Progress & Telemetry</h1>
          <p className="text-subhead" style={{ marginTop: 2 }}>Track your curriculum completion, competencies, and learning velocity.</p>
        </div>
      </header>

      {/* ── Summary Grid (Circular Progress + 4 Stats) ─────────────── */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Circular Progress Card */}
        <div className="card p-6 flex flex-col items-center justify-center text-center">
          <div className="relative w-36 h-36 flex items-center justify-center mb-3">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" fill="none" stroke="var(--bg-elevated)" strokeWidth="8" />
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="var(--accent-green)"
                strokeWidth="8"
                strokeDasharray={`${overallProgress * 2.64} 264`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>{overallProgress}%</span>
              <span className="text-caption" style={{ color: 'var(--text-muted)', marginTop: 2 }}>OVERALL</span>
            </div>
          </div>
          <div className="text-heading" style={{ fontSize: '1rem' }}>Semester Completion</div>
          <p className="text-caption" style={{ color: 'var(--accent-green)', fontWeight: 500 }}>Ahead of 84% of cohort</p>
        </div>

        {/* 4 Quick Stat Cards */}
        <div className="md:col-span-2 grid grid-cols-2 gap-4">
          <div className="kpi-card">
            <div className="flex items-center gap-3">
              <div className="kpi-icon-container">
                <BookOpen size={18} color="var(--accent-blue)" />
              </div>
              <div>
                <div className="text-display" style={{ fontSize: '1.5rem', lineHeight: 1.1 }}>{completedLessons}</div>
                <div className="text-caption">Lessons Completed</div>
              </div>
            </div>
          </div>
          <div className="kpi-card">
            <div className="flex items-center gap-3">
              <div className="kpi-icon-container">
                <CheckCircle2 size={18} color="var(--accent-green)" />
              </div>
              <div>
                <div className="text-display" style={{ fontSize: '1.5rem', lineHeight: 1.1 }}>92%</div>
                <div className="text-caption">Avg Assessment Score</div>
              </div>
            </div>
          </div>
          <div className="kpi-card">
            <div className="flex items-center gap-3">
              <div className="kpi-icon-container">
                <Clock size={18} color="var(--accent-purple)" />
              </div>
              <div>
                <div className="text-display" style={{ fontSize: '1.5rem', lineHeight: 1.1 }}>{totalLearningHours}h</div>
                <div className="text-caption">Total Study Hours</div>
              </div>
            </div>
          </div>
          <div className="kpi-card">
            <div className="flex items-center gap-3">
              <div className="kpi-icon-container">
                <Award size={18} color="var(--accent-orange)" />
              </div>
              <div>
                <div className="text-display" style={{ fontSize: '1.5rem', lineHeight: 1.1 }}>1 / 6</div>
                <div className="text-caption">Certificates Earned</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Performance History Chart ──────────────────────────────── */}
      <section className="card p-5">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-heading" style={{ fontSize: '1.05rem' }}>6-Month Performance Trend</h2>
            <p className="text-caption">Your monthly average score compared against cohort benchmark.</p>
          </div>
          <span className="badge badge-green">+22% Improvement</span>
        </div>

        <div style={{ width: '100%', height: 230 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={PERFORMANCE_OVER_TIME} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorProgScore" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={chartTheme.primaryColor} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={chartTheme.primaryColor} stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke={chartTheme.grid.stroke} strokeDasharray={chartTheme.grid.strokeDasharray} vertical={false} />
              <XAxis dataKey="month" tick={chartTheme.xAxis} axisLine={false} tickLine={false} />
              <YAxis domain={[40, 100]} tick={chartTheme.yAxis} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={chartTheme.tooltip.contentStyle} labelStyle={chartTheme.tooltip.labelStyle} />
              <Area type="monotone" dataKey="score" stroke={chartTheme.primaryColor} strokeWidth={2.5} fillOpacity={1} fill="url(#colorProgScore)" name="Your Score" />
              <Area type="monotone" dataKey="avg" stroke={theme === 'dark' ? '#616b7c' : '#9ca3af'} strokeWidth={1.8} strokeDasharray="4 4" fill="none" name="Cohort Average" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* ── Course Progress & Skills Grid ──────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Course Completion Breakdown */}
        <section className="card p-5">
          <h2 className="text-heading mb-4" style={{ fontSize: '1.05rem' }}>Course Completion Status</h2>
          <div className="flex flex-col gap-4">
            {courseBreakdown.map((c) => (
              <div key={c.courseId}>
                <div className="flex justify-between items-center text-caption mb-1.5">
                  <span className="font-medium text-[var(--text-primary)]">{c.courseTitle}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[var(--text-muted)] text-[11px]">{c.completedLessons}/{c.totalLessons}</span>
                    <span className="font-mono font-semibold text-[var(--accent-green)]">{c.progressPercentage}%</span>
                  </div>
                </div>
                <div className="progress-track" style={{ height: 6 }}>
                  <div className="progress-fill" style={{ width: `${c.progressPercentage}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skill Proficiencies */}
        <section className="card p-5">
          <h2 className="text-heading mb-4" style={{ fontSize: '1.05rem' }}>Core Competencies</h2>
          <div className="flex flex-col gap-4">
            {subjectProficiency.map((sub, i) => (
              <div key={i}>
                <div className="flex justify-between items-center text-caption mb-1.5">
                  <div>
                    <span className="font-medium text-[var(--text-primary)]">{sub.subject}</span>
                    <span className="text-caption ml-2" style={{ color: 'var(--text-muted)' }}>({sub.course})</span>
                  </div>
                  <span className="font-mono font-semibold" style={{ color: sub.score >= 80 ? 'var(--accent-green)' : 'var(--text-secondary)' }}>
                    {sub.score}%
                  </span>
                </div>
                <div className="progress-track" style={{ height: 6 }}>
                  <div 
                    className="progress-fill" 
                    style={{ 
                      width: `${sub.score}%`,
                      background: sub.score >= 85 ? 'var(--accent-green)' : sub.score >= 70 ? 'var(--accent-blue)' : 'var(--accent-purple)'
                    }} 
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export { StudentProgress };
