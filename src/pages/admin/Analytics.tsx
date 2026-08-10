import { useState } from 'react';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  BarChart, Bar, PieChart, Pie, Cell,
} from 'recharts';
import { Users, BookOpen, TrendingUp, Clock, ArrowUpRight } from 'lucide-react';
import { ENGAGEMENT_CHART, COURSE_PERFORMANCE_CHART, COMPLETION_RATE_DATA, SUBMISSION_DATA, ADMIN_STUDENTS, ADMIN_KPI } from '../../data/mockData';

export function AdminAnalytics() {
  const [range, setRange] = useState<'week' | 'month' | 'semester'>('month');

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 className="text-title" style={{ color: 'var(--text-primary)' }}>Analytics & Insights</h1>
          <p className="text-body" style={{ color: 'var(--text-secondary)', marginTop: 4 }}>
            Platform-wide metrics and performance data
          </p>
        </div>
        <div style={{ display: 'flex', gap: 4, background: 'var(--bg-elevated)', padding: 4, borderRadius: 10, border: '1px solid var(--border)' }}>
          {(['week', 'month', 'semester'] as const).map(r => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className="btn btn-sm"
              style={{
                background: range === r ? 'var(--accent-green)' : 'transparent',
                color: range === r ? '#fff' : 'var(--text-secondary)',
                textTransform: 'capitalize',
                border: 'none',
                padding: '6px 14px',
              }}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* KPI row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 }}>
        {[
          { label: 'Active Students', value: ADMIN_KPI.activeStudents.toLocaleString(), icon: <Users size={20} />, color: 'var(--accent-blue)' },
          { label: 'Completion Rate', value: `${ADMIN_KPI.completionRate}%`, icon: <BookOpen size={20} />, color: 'var(--accent-green)' },
          { label: 'Avg Performance', value: `${ADMIN_KPI.avgPerformance}%`, icon: <TrendingUp size={20} />, color: 'var(--accent-purple)' },
          { label: 'Avg Session', value: ADMIN_KPI.avgSessionTime, icon: <Clock size={20} />, color: 'var(--accent-orange)' },
        ].map((kpi, i) => (
          <div key={i} className="card animate-fade-in" style={{ padding: '18px 20px', animationDelay: `${i * 60}ms` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 40, height: 40, borderRadius: 10,
                background: `${kpi.color}22`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: kpi.color,
              }}>
                {kpi.icon}
              </div>
              <div>
                <div className="text-label" style={{ color: 'var(--text-muted)' }}>{kpi.label}</div>
                <div className="text-heading" style={{ color: 'var(--text-primary)' }}>{kpi.value}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Student Engagement chart */}
      <div className="card animate-fade-in delay-100" style={{ padding: 24 }}>
        <div style={{ marginBottom: 16 }}>
          <div className="text-heading" style={{ color: 'var(--text-primary)' }}>Student Engagement</div>
          <div className="text-caption" style={{ color: 'var(--text-secondary)' }}>Active students and sessions over time</div>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={ENGAGEMENT_CHART} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="engActive" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#39a841" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#39a841" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="engSessions" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis dataKey="week" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-light)', borderRadius: 10, boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}
              labelStyle={{ color: 'var(--text-primary)', fontWeight: 600 }}
              itemStyle={{ color: 'var(--text-secondary)' }}
            />
            <Area type="monotone" dataKey="active" name="Active Students" stroke="#39a841" strokeWidth={2} fill="url(#engActive)" />
            <Area type="monotone" dataKey="sessions" name="Sessions" stroke="#3b82f6" strokeWidth={2} fill="url(#engSessions)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Two charts row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Course Performance */}
        <div className="card animate-fade-in delay-150" style={{ padding: 24 }}>
          <div className="text-heading" style={{ color: 'var(--text-primary)', marginBottom: 16 }}>Course Performance</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={COURSE_PERFORMANCE_CHART} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="course" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 100]} />
              <Tooltip contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-light)', borderRadius: 10 }} labelStyle={{ color: 'var(--text-primary)' }} itemStyle={{ color: 'var(--text-secondary)' }} />
              <Bar dataKey="avg" name="Avg Score %" fill="#39a841" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Completion Rate donut */}
        <div className="card animate-fade-in delay-200" style={{ padding: 24 }}>
          <div className="text-heading" style={{ color: 'var(--text-primary)', marginBottom: 16 }}>Completion Rate</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <ResponsiveContainer width="50%" height={200}>
              <PieChart>
                <Pie data={COMPLETION_RATE_DATA} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                  {COMPLETION_RATE_DATA.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-light)', borderRadius: 10 }} itemStyle={{ color: 'var(--text-secondary)' }} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
              {COMPLETION_RATE_DATA.map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 3, background: item.color, flexShrink: 0 }} />
                  <div className="text-caption" style={{ color: 'var(--text-secondary)', flex: 1 }}>{item.name}</div>
                  <div className="text-body" style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{item.value}%</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Assignment Submissions + At-Risk Students */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Submissions donut */}
        <div className="card animate-fade-in delay-200" style={{ padding: 24 }}>
          <div className="text-heading" style={{ color: 'var(--text-primary)', marginBottom: 16 }}>Assignment Submissions</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <ResponsiveContainer width="50%" height={180}>
              <PieChart>
                <Pie data={SUBMISSION_DATA} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value">
                  {SUBMISSION_DATA.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-light)', borderRadius: 10 }} itemStyle={{ color: 'var(--text-secondary)' }} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
              {SUBMISSION_DATA.map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 3, background: item.color, flexShrink: 0 }} />
                  <div className="text-caption" style={{ color: 'var(--text-secondary)', flex: 1 }}>{item.name}</div>
                  <div className="text-body" style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{item.value}%</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* At-risk students */}
        <div className="card animate-fade-in delay-250" style={{ padding: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div className="text-heading" style={{ color: 'var(--text-primary)' }}>Students Needing Attention</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {ADMIN_STUDENTS.filter(s => s.status === 'at_risk' || s.performance < 65).slice(0, 5).map(s => (
              <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(245,130,78,0.15)', border: '1px solid rgba(245,130,78,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.75rem', color: 'var(--accent-orange)', flexShrink: 0 }}>
                  {s.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
                </div>
                <div style={{ flex: 1 }}>
                  <div className="text-body" style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{s.name}</div>
                  <div className="text-caption" style={{ color: 'var(--text-muted)' }}>{s.program} · Sem {s.semester}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="text-body" style={{ color: s.performance < 60 ? '#f87171' : 'var(--accent-orange)', fontWeight: 600 }}>{s.performance}%</div>
                  <div className="text-caption" style={{ color: 'var(--text-muted)' }}>performance</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
