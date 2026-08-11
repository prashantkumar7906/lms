import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen, Clock, Activity, Flame, ChevronRight, CheckCircle2,
  PlayCircle, Code2, ArrowUpRight, ArrowRight, Calendar,
  Trophy, Terminal
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { useAuth } from '../../auth/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { getChartTheme } from '../../theme/tokens';
import { progressApi, type DynamicProgressData } from '../../api/progress';
import { PERFORMANCE_OVER_TIME, UPCOMING_ACTIVITIES } from '../../data/mockData';

export default function StudentDashboard() {
  const { user } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [progressData, setProgressData] = useState<DynamicProgressData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const chartTheme = getChartTheme(theme);
  const firstName = user?.name ? user.name.split(' ')[0] : 'Prashant';

  useEffect(() => {
    let isMounted = true;
    progressApi.getStudentProgress()
      .then((data) => {
        if (isMounted && data) setProgressData(data);
      })
      .catch(() => {})
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });
    return () => { isMounted = false; };
  }, []);

  const overallProgress = progressData?.overallProgress ?? 72;
  const completedLessons = progressData?.completedLessonsCount ?? 18;
  const totalLessons = progressData?.totalLessonsCount ?? 25;
  const activeCourses = progressData?.activeCoursesCount ?? 6;
  const learningHours = progressData?.totalLearningHours ?? 42;
  const streakDays = progressData?.streakDays ?? 7;
  const subjectProficiency = progressData?.subjectProficiency ?? [
    { subject: 'Python Fundamentals', score: 91, course: 'Python Programming' },
    { subject: 'Functions & Scope', score: 88, course: 'Python Programming' },
    { subject: 'Object-Oriented Design', score: 76, course: 'OOP' },
    { subject: 'Binary Trees & Graphs', score: 76, course: 'Data Structures' },
    { subject: 'SQL & Normalization', score: 79, course: 'DBMS' },
  ];

  return (
    <div className="animate-fade-in flex flex-col gap-6 w-full max-w-7xl mx-auto">
      {/* ── Top Header Greeting ────────────────────────────────────── */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-display" style={{ color: 'var(--text-primary)' }}>
            Good morning, {firstName} 👋
          </h1>
          <p className="text-subhead" style={{ marginTop: 2 }}>
            Here is your daily learning overview, dynamic progress telemetry, and upcoming coursework.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/student/leaderboard')}
            className="btn btn-secondary btn-sm"
            style={{ display: 'flex', alignItems: 'center', gap: 6 }}
          >
            <Trophy size={15} color="var(--accent-green)" />
            <span>Leaderboard #3</span>
          </button>
          <button
            onClick={() => navigate('/student/courses')}
            className="btn btn-primary btn-sm"
          >
            Explore Courses
          </button>
        </div>
      </header>

      {/* ── 4 KPI Metric Cards ─────────────────────────────────────── */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Active Courses */}
        <div className="kpi-card">
          <div className="flex items-center justify-between">
            <div className="kpi-icon-container">
              <BookOpen size={18} color="var(--accent-blue)" />
            </div>
            <span className="badge badge-blue">Active</span>
          </div>
          <div>
            <div className="text-display" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
              0{activeCourses}
            </div>
            <div className="text-caption" style={{ color: 'var(--text-muted)' }}>Enrolled Curriculums</div>
          </div>
        </div>

        {/* Overall Average Progress */}
        <div className="kpi-card">
          <div className="flex items-center justify-between">
            <div className="kpi-icon-container">
              <Activity size={18} color="var(--accent-green)" />
            </div>
            <span className="badge badge-green">Dynamic</span>
          </div>
          <div>
            <div className="text-display" style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--accent-green)' }}>
              {overallProgress}%
            </div>
            <div className="text-caption" style={{ color: 'var(--text-muted)' }}>Overall Catalog Progress</div>
          </div>
        </div>

        {/* Learning Time */}
        <div className="kpi-card">
          <div className="flex items-center justify-between">
            <div className="kpi-icon-container">
              <Clock size={18} color="var(--accent-purple)" />
            </div>
            <span className="badge badge-purple">Time</span>
          </div>
          <div>
            <div className="text-display" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
              {learningHours}h
            </div>
            <div className="text-caption" style={{ color: 'var(--text-muted)' }}>Total Learning Hours</div>
          </div>
        </div>

        {/* Learning Streak */}
        <div className="kpi-card">
          <div className="flex items-center justify-between">
            <div className="kpi-icon-container">
              <Flame size={18} color="var(--accent-orange)" />
            </div>
            <span className="badge badge-orange">Hot</span>
          </div>
          <div>
            <div className="text-display" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
              0{streakDays}
            </div>
            <div className="text-caption" style={{ color: 'var(--text-muted)' }}>Days Active Streak</div>
          </div>
        </div>
      </section>

      {/* ── Main Content Grid: Hero Card + Sidebar Widgets ──────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Columns: Continue Learning Hero & Analytics Area Chart */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* Continue Learning Hero Card */}
          <section className="card-hero" style={{ background: 'var(--bg-surface)' }}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="badge badge-green">In Progress</span>
                <span className="text-caption" style={{ color: 'var(--text-muted)' }}>• MCA301</span>
              </div>
              <span className="text-caption font-semibold" style={{ color: 'var(--accent-green)' }}>
                {completedLessons} / {totalLessons} Lessons Completed ({overallProgress}%)
              </span>
            </div>

            <div className="mb-4">
              <h2 className="text-title" style={{ fontSize: '1.35rem', marginBottom: 4 }}>
                Python Programming Masterclass
              </h2>
              <p className="text-body" style={{ fontSize: '0.875rem' }}>
                Unit 3: Functions, Scope & Closures — Lesson 19: Inheritance & Method Resolution Order (MRO)
              </p>
            </div>

            {/* Dynamic Progress Bar */}
            <div className="mb-6">
              <div className="progress-track" style={{ height: 8 }}>
                <div className="progress-fill" style={{ width: `${overallProgress}%` }} />
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--border)]">
              <div className="flex items-center gap-4 text-caption" style={{ color: 'var(--text-secondary)' }}>
                <span className="flex items-center gap-1.5">
                  <PlayCircle size={14} color="var(--accent-green)" />
                  50 Mins Lesson
                </span>
                <span className="flex items-center gap-1.5">
                  <Code2 size={14} color="var(--accent-blue)" />
                  Interactive Runner
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => navigate('/student/courses/python-programming')}
                  className="btn btn-secondary btn-sm"
                >
                  Syllabus
                </button>
                <button
                  onClick={() => navigate('/student/learning/les-01')}
                  className="btn btn-primary btn-sm"
                  style={{ gap: 6 }}
                >
                  <span>Continue Lesson</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </section>

          {/* Academic Performance Over Time (Recharts AreaChart) */}
          <section className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-heading" style={{ fontSize: '1.05rem' }}>Performance Velocity</h3>
                <p className="text-caption">Monthly average exam scores vs cohort benchmark.</p>
              </div>
              <div className="flex items-center gap-3 text-caption">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-green)] inline-block" />
                  <span>Your Score</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--text-muted)] inline-block" />
                  <span>Class Average</span>
                </div>
              </div>
            </div>

            <div style={{ width: '100%', height: 230 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={PERFORMANCE_OVER_TIME} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={chartTheme.primaryColor} stopOpacity={0.25} />
                      <stop offset="95%" stopColor={chartTheme.primaryColor} stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke={chartTheme.grid.stroke} strokeDasharray={chartTheme.grid.strokeDasharray} vertical={false} />
                  <XAxis dataKey="month" tick={chartTheme.xAxis} axisLine={false} tickLine={false} />
                  <YAxis domain={[40, 100]} tick={chartTheme.yAxis} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={chartTheme.tooltip.contentStyle} labelStyle={chartTheme.tooltip.labelStyle} />
                  <Area
                    type="monotone"
                    dataKey="score"
                    stroke={chartTheme.primaryColor}
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#colorScore)"
                    name="Your Score"
                  />
                  <Area
                    type="monotone"
                    dataKey="avg"
                    stroke={theme === 'dark' ? '#616b7c' : '#9ca3af'}
                    strokeWidth={1.8}
                    strokeDasharray="4 4"
                    fill="none"
                    name="Class Average"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </section>

        </div>

        {/* Right 1 Column: Upcoming Deadlines & Competency Proficiencies */}
        <div className="flex flex-col gap-6">
          
          {/* Upcoming Work */}
          <section className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-heading" style={{ fontSize: '1.05rem' }}>Upcoming Tasks</h3>
              <button 
                onClick={() => navigate('/student/assignments')}
                className="text-caption font-semibold text-[var(--accent-green)] hover:underline"
              >
                View All
              </button>
            </div>

            <div className="flex flex-col gap-3">
              {UPCOMING_ACTIVITIES.slice(0, 4).map(act => (
                <div 
                  key={act.id}
                  onClick={() => navigate(act.type === 'assignment' ? '/student/assignments' : '/student/assessments')}
                  className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] hover:border-[var(--border-light)] transition-all cursor-pointer flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div 
                      className="w-2 h-8 rounded-full shrink-0" 
                      style={{ 
                        background: act.daysLeft <= 1 ? 'var(--accent-orange)' : act.type === 'assignment' ? 'var(--accent-blue)' : 'var(--accent-purple)' 
                      }} 
                    />
                    <div className="overflow-hidden">
                      <div className="text-body font-semibold truncate text-[var(--text-primary)]" style={{ fontSize: '0.8125rem' }}>
                        {act.title}
                      </div>
                      <div className="text-caption" style={{ color: 'var(--text-muted)', fontSize: '0.6875rem' }}>
                        {act.course}
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span 
                      className="badge"
                      style={{ 
                        background: act.daysLeft <= 1 ? 'rgba(249,153,48,0.15)' : 'var(--bg-surface)',
                        color: act.daysLeft <= 1 ? 'var(--accent-orange)' : 'var(--text-secondary)',
                        fontSize: '0.625rem'
                      }}
                    >
                      {act.daysLeft === 1 ? 'Tomorrow' : `${act.daysLeft}d left`}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Subject Proficiencies */}
          <section className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-heading" style={{ fontSize: '1.05rem' }}>Skill Proficiencies</h3>
              <span className="text-caption font-semibold text-[var(--accent-green)]">Top 8%</span>
            </div>

            <div className="flex flex-col gap-3.5">
              {subjectProficiency.map((sub, i) => (
                <div key={i}>
                  <div className="flex justify-between items-center text-caption mb-1">
                    <span className="font-medium text-[var(--text-primary)]">{sub.subject}</span>
                    <span className="font-mono font-semibold" style={{ color: sub.score >= 85 ? 'var(--accent-green)' : 'var(--text-secondary)' }}>
                      {sub.score}%
                    </span>
                  </div>
                  <div className="progress-track" style={{ height: 5 }}>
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
    </div>
  );
}

export { StudentDashboard };
