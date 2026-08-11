import React, { useState } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
  ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell
} from 'recharts';
import { TrendingUp, Users, BookOpen, Clock, AlertTriangle } from 'lucide-react';
import {
  ADMIN_KPI, ENGAGEMENT_CHART, COURSE_PERFORMANCE_CHART,
  COMPLETION_RATE_DATA, SUBMISSION_DATA, ADMIN_STUDENTS
} from '../../data/mockData';

export default function AdminAnalytics() {
  const [timeRange, setTimeRange] = useState('Month');
  const atRiskStudents = ADMIN_STUDENTS.filter(s => s.status === 'at_risk');

  return (
    <div className="animate-fade-in flex flex-col gap-6 w-full max-w-7xl mx-auto pb-10">
      {/* ── Page Header ────────────────────────────────────────────── */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-display" style={{ color: 'var(--text-primary)' }}>Institutional Telemetry & Analytics</h1>
          <p className="text-subhead" style={{ marginTop: 2 }}>High-resolution learning telemetry, retention metrics, and cohort benchmarks.</p>
        </div>

        <div className="flex gap-1 p-1 bg-[var(--bg-elevated)] rounded-lg border border-[var(--border)] self-start sm:self-auto">
          {['Week', 'Month', 'Semester'].map(t => (
            <button
              key={t}
              onClick={() => setTimeRange(t)}
              className="btn btn-ghost btn-sm"
              style={{
                padding: '4px 12px',
                fontSize: '0.75rem',
                borderRadius: 6,
                background: timeRange === t ? 'var(--bg-surface)' : 'transparent',
                color: timeRange === t ? 'var(--text-primary)' : 'var(--text-muted)',
                boxShadow: timeRange === t ? 'var(--shadow-card)' : 'none',
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </header>

      {/* ── 4 Top KPI Cards ────────────────────────────────────────── */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="kpi-card">
          <div className="text-caption">Active Users / Week</div>
          <div className="text-display" style={{ fontSize: '1.75rem' }}>842</div>
          <div className="text-caption" style={{ color: 'var(--accent-green)' }}>+12% vs last month</div>
        </div>
        <div className="kpi-card">
          <div className="text-caption">Avg Daily Session</div>
          <div className="text-display" style={{ fontSize: '1.75rem' }}>48 min</div>
          <div className="text-caption" style={{ color: 'var(--text-secondary)' }}>Target: 45 min</div>
        </div>
        <div className="kpi-card">
          <div className="text-caption">Course Pass Rate</div>
          <div className="text-display" style={{ fontSize: '1.75rem' }}>92.4%</div>
          <div className="text-caption" style={{ color: 'var(--accent-green)' }}>+1.8% institutional gain</div>
        </div>
        <div className="kpi-card">
          <div className="text-caption">Mentor Response Time</div>
          <div className="text-display" style={{ fontSize: '1.75rem' }}>4.8m</div>
          <div className="text-caption" style={{ color: 'var(--accent-blue)' }}>SLA 99.4% achieved</div>
        </div>
      </section>

      {/* ── Visual Charts ──────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Engagement Area Chart */}
        <section className="card flex flex-col gap-4">
          <h3 className="text-heading">User Engagement Trend</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ENGAGEMENT_CHART} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="anaActiveUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent-green)" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="var(--accent-green)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="week" stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: 'var(--bg-elevated)',
                    border: '1px solid var(--border-light)',
                    borderRadius: '10px',
                    boxShadow: 'var(--shadow-dropdown)',
                    color: 'var(--text-primary)',
                  }}
                />
                <Area type="monotone" dataKey="active" name="Active Users" stroke="var(--accent-green)" strokeWidth={2} fill="url(#anaActiveUsers)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Course Benchmark Bar Chart */}
        <section className="card flex flex-col gap-4">
          <h3 className="text-heading">Average Exam Scores by Course</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={COURSE_PERFORMANCE_CHART} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="course" stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} domain={[0, 100]} />
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: 'var(--bg-elevated)',
                    border: '1px solid var(--border-light)',
                    borderRadius: '10px',
                    boxShadow: 'var(--shadow-dropdown)',
                    color: 'var(--text-primary)',
                  }}
                />
                <Bar dataKey="avg" name="Avg Score %" fill="var(--accent-green)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      {/* ── At-Risk Intervention List ──────────────────────────────── */}
      <section className="card p-0 overflow-hidden">
        <div className="p-4 border-b border-[var(--border)] flex justify-between items-center">
          <div className="flex items-center gap-2">
            <AlertTriangle size={18} color="var(--accent-orange)" />
            <h3 className="text-heading">Students Requiring Academic Intervention</h3>
          </div>
          <span className="badge badge-orange">{atRiskStudents.length} Flagged</span>
        </div>

        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Progress</th>
                <th>Performance</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {atRiskStudents.map(student => (
                <tr key={student.id}>
                  <td>
                    <div className="text-body font-medium text-[var(--text-primary)]">{student.name}</div>
                    <div className="text-caption font-mono text-[var(--text-muted)]">{student.id}</div>
                  </td>
                  <td>{student.progress}%</td>
                  <td>
                    <span className="font-bold text-[var(--accent-orange)]">{student.performance}%</span>
                  </td>
                  <td>
                    <span className="badge badge-orange">At Risk</span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button className="btn btn-secondary btn-sm" style={{ fontSize: '0.75rem' }}>
                      Assign Tutor
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export { AdminAnalytics };
