import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users, BookOpen, Clock, TrendingUp, MoreVertical,
  ArrowUpRight, AlertCircle, CheckCircle2, BarChart2, ShieldCheck
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
  ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell
} from 'recharts';
import { useAuth } from '../../auth/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { getChartTheme } from '../../theme/tokens';
import { analyticsApi } from '../../api/analytics';
import {
  ADMIN_KPI, ENGAGEMENT_CHART, COURSE_PERFORMANCE_CHART,
  COMPLETION_RATE_DATA, SUBMISSION_DATA, ADMIN_STUDENTS
} from '../../data/mockData';

export default function AdminDashboard() {
  const { user } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [overview, setOverview] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const chartTheme = getChartTheme(theme);

  useEffect(() => {
    let isMounted = true;
    analyticsApi.getOverview()
      .then((data) => {
        if (isMounted && data) setOverview(data);
      })
      .catch(() => {})
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });
    return () => { isMounted = false; };
  }, []);

  const kpi = overview || ADMIN_KPI;
  const engagementData = overview?.engagementSeries || ENGAGEMENT_CHART;
  const coursePerfData = overview?.courseBenchmarks || COURSE_PERFORMANCE_CHART;
  const completionData = overview?.completionDonut || COMPLETION_RATE_DATA;
  const submissionData = overview?.submissionDonut || SUBMISSION_DATA;

  return (
    <div className="animate-fade-in flex flex-col gap-6 w-full max-w-7xl mx-auto">
      {/* ── Top Header ────────────────────────────────────────────── */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-display" style={{ color: 'var(--text-primary)' }}>
            Admin Command Console
          </h1>
          <p className="text-subhead" style={{ marginTop: 2 }}>
            Real-time institutional telemetry, student progress monitoring, and grading queues.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/admin/reports')}
            className="btn btn-secondary btn-sm"
          >
            Export Telemetry
          </button>
          <button
            onClick={() => navigate('/admin/students')}
            className="btn btn-primary btn-sm"
          >
            Manage Students
          </button>
        </div>
      </header>

      {/* ── 4 Executive KPI Cards ──────────────────────────────────── */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Students */}
        <div className="kpi-card">
          <div className="flex justify-between items-center">
            <div className="kpi-icon-container">
              <Users size={18} color="var(--accent-blue)" />
            </div>
            <span className="badge badge-green">+{kpi.studentGrowth || 8.4}%</span>
          </div>
          <div>
            <div className="text-display" style={{ fontSize: '1.75rem', lineHeight: 1.1 }}>
              {(kpi.totalStudents || 1248).toLocaleString()}
            </div>
            <div className="text-caption" style={{ color: 'var(--text-muted)' }}>Total Enrolled Students</div>
          </div>
        </div>

        {/* Active Courses */}
        <div className="kpi-card">
          <div className="flex justify-between items-center">
            <div className="kpi-icon-container">
              <BookOpen size={18} color="var(--accent-green)" />
            </div>
            <span className="badge badge-green">Live</span>
          </div>
          <div>
            <div className="text-display" style={{ fontSize: '1.75rem', lineHeight: 1.1 }}>
              {kpi.activeCoursesCount || kpi.activeCourses || 24}
            </div>
            <div className="text-caption" style={{ color: 'var(--text-muted)' }}>Active Curriculums</div>
          </div>
        </div>

        {/* Avg Performance */}
        <div className="kpi-card">
          <div className="flex justify-between items-center">
            <div className="kpi-icon-container">
              <TrendingUp size={18} color="var(--accent-purple)" />
            </div>
            <span className="badge badge-green">+2.1%</span>
          </div>
          <div>
            <div className="text-display" style={{ fontSize: '1.75rem', lineHeight: 1.1, color: 'var(--accent-green)' }}>
              {kpi.averagePerformanceScore || kpi.avgPerformance || 76}%
            </div>
            <div className="text-caption" style={{ color: 'var(--text-muted)' }}>Avg Cohort Performance</div>
          </div>
        </div>

        {/* Pending Reviews */}
        <div className="kpi-card">
          <div className="flex justify-between items-center">
            <div className="kpi-icon-container">
              <Clock size={18} color="var(--accent-orange)" />
            </div>
            <span className="badge badge-orange">Queue</span>
          </div>
          <div>
            <div className="text-display" style={{ fontSize: '1.75rem', lineHeight: 1.1 }}>
              {kpi.pendingAssignmentReviews || kpi.pendingAssessments || 86}
            </div>
            <div className="text-caption" style={{ color: 'var(--text-muted)' }}>Pending Submissions</div>
          </div>
        </div>
      </section>

      {/* ── Main Analytics Section (Engagement & Performance) ─────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Student Engagement Over Time */}
        <div className="lg:col-span-2 card p-5 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-heading" style={{ fontSize: '1.05rem' }}>Weekly Student Engagement</h2>
              <p className="text-caption">Active student volume and study session metrics.</p>
            </div>
            <div className="flex items-center gap-4 text-caption">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-green)] inline-block" />
                <span>Active Users</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-blue)] inline-block" />
                <span>Sessions</span>
              </div>
            </div>
          </div>

          <div style={{ width: '100%', height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={engagementData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={chartTheme.primaryColor} stopOpacity={0.25} />
                    <stop offset="95%" stopColor={chartTheme.primaryColor} stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="colorSessions" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={chartTheme.secondaryColor} stopOpacity={0.25} />
                    <stop offset="95%" stopColor={chartTheme.secondaryColor} stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke={chartTheme.grid.stroke} strokeDasharray={chartTheme.grid.strokeDasharray} vertical={false} />
                <XAxis dataKey="week" tick={chartTheme.xAxis} axisLine={false} tickLine={false} />
                <YAxis tick={chartTheme.yAxis} axisLine={false} tickLine={false} />
                <RechartsTooltip contentStyle={chartTheme.tooltip.contentStyle} labelStyle={chartTheme.tooltip.labelStyle} />
                <Area type="monotone" dataKey="active" stroke={chartTheme.primaryColor} strokeWidth={2.5} fillOpacity={1} fill="url(#colorActive)" name="Active Students" />
                <Area type="monotone" dataKey="sessions" stroke={chartTheme.secondaryColor} strokeWidth={2} fillOpacity={1} fill="url(#colorSessions)" name="Sessions" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right 1 Col: Course Benchmarks BarChart */}
        <div className="card p-5 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-heading" style={{ fontSize: '1.05rem' }}>Course Benchmarks</h2>
              <p className="text-caption">Average score by curriculum track.</p>
            </div>
            <span className="badge badge-green">Live</span>
          </div>

          <div style={{ width: '100%', height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={coursePerfData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid stroke={chartTheme.grid.stroke} strokeDasharray={chartTheme.grid.strokeDasharray} vertical={false} />
                <XAxis dataKey="course" tick={chartTheme.xAxis} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={chartTheme.yAxis} axisLine={false} tickLine={false} />
                <RechartsTooltip contentStyle={chartTheme.tooltip.contentStyle} labelStyle={chartTheme.tooltip.labelStyle} />
                <Bar dataKey="avgScore" fill={chartTheme.primaryColor} radius={[4, 4, 0, 0]} name="Avg Score %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* ── Secondary Charts & Recent Student Telemetry Table ──────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 1 Col: Completion & Submission Breakdown Donuts */}
        <div className="flex flex-col gap-6">
          <div className="card p-5">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-heading" style={{ fontSize: '0.9375rem' }}>Course Completion Rate</h3>
              <span className="text-body font-bold text-[var(--accent-green)]">{kpi.completionRatePercentage || 68}%</span>
            </div>
            <div style={{ width: '100%', height: 130 }} className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={completionData} cx="50%" cy="50%" innerRadius={36} outerRadius={52} paddingAngle={4} dataKey="value">
                    {completionData.map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip contentStyle={chartTheme.tooltip.contentStyle} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card p-5">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-heading" style={{ fontSize: '0.9375rem' }}>Submission Compliance</h3>
              <span className="text-body font-bold text-[var(--accent-green)]">74% On-Time</span>
            </div>
            <div style={{ width: '100%', height: 130 }} className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={submissionData} cx="50%" cy="50%" innerRadius={36} outerRadius={52} paddingAngle={4} dataKey="value">
                    {submissionData.map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip contentStyle={chartTheme.tooltip.contentStyle} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right 2 Cols: Student Directory Telemetry Table */}
        <div className="lg:col-span-2 card p-0 overflow-hidden flex flex-col justify-between">
          <div>
            <div className="p-4 border-b border-[var(--border)] flex justify-between items-center">
              <div>
                <h3 className="text-heading" style={{ fontSize: '1rem' }}>Cohort Performance Directory</h3>
                <p className="text-caption">Recent student activity and academic status.</p>
              </div>
              <button
                onClick={() => navigate('/admin/students')}
                className="btn btn-ghost btn-sm"
                style={{ fontSize: '0.75rem' }}
              >
                View Full Directory →
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>ID</th>
                    <th>Progress</th>
                    <th>Score</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {ADMIN_STUDENTS.slice(0, 5).map(student => (
                    <tr key={student.id}>
                      <td>
                        <div className="flex items-center gap-2.5">
                          <div
                            style={{
                              width: 30,
                              height: 30,
                              borderRadius: '50%',
                              background: 'rgba(57,168,65,0.15)',
                              border: '1px solid rgba(57,168,65,0.3)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontWeight: 700,
                              fontSize: '0.7rem',
                              color: 'var(--accent-green)',
                            }}
                          >
                            {student.name.split(' ').map(w => w[0]).join('')}
                          </div>
                          <div>
                            <div className="text-body font-semibold text-[var(--text-primary)]" style={{ fontSize: '0.8125rem' }}>{student.name}</div>
                            <div className="text-caption" style={{ color: 'var(--text-muted)', fontSize: '0.6875rem' }}>{student.program} Sem {student.semester}</div>
                          </div>
                        </div>
                      </td>
                      <td className="text-caption font-mono" style={{ color: 'var(--text-secondary)' }}>{student.id}</td>
                      <td>
                        <div className="flex items-center gap-2" style={{ maxWidth: 100 }}>
                          <div className="progress-track" style={{ height: 4 }}>
                            <div className="progress-fill" style={{ width: `${student.progress}%` }} />
                          </div>
                          <span className="text-caption font-mono" style={{ fontSize: '0.6875rem' }}>{student.progress}%</span>
                        </div>
                      </td>
                      <td>
                        <span className="text-caption font-mono font-bold" style={{ color: student.performance >= 80 ? 'var(--accent-green)' : 'var(--text-secondary)' }}>
                          {student.performance}%
                        </span>
                      </td>
                      <td>
                        {student.status === 'active' ? (
                          <span className="badge badge-green">Active</span>
                        ) : student.status === 'at_risk' ? (
                          <span className="badge badge-orange">At Risk</span>
                        ) : (
                          <span className="badge badge-grey">Inactive</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export { AdminDashboard };
