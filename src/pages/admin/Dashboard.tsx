import React from 'react';
import { Users, BookOpen, Clock, TrendingUp, MoreVertical } from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, Legend
} from 'recharts';
import { useAuth } from '../../auth/AuthContext';
import { ADMIN_KPI, ENGAGEMENT_CHART, COURSE_PERFORMANCE_CHART, COMPLETION_RATE_DATA, SUBMISSION_DATA, ADMIN_STUDENTS } from '../../data/mockData';

const COLORS = ['var(--accent-blue)', 'var(--accent-purple)', 'var(--accent-green)', 'var(--accent-orange)'];

export default function AdminDashboard() {
  const { user } = useAuth();
  
  return (
    <div className="animate-fade-in p-6 max-w-7xl mx-auto space-y-6">
      <div className="mb-8">
        <h1 className="text-display mb-1">Good morning, {user?.name.split(' ')[0] || 'Admin'}</h1>
        <p className="text-secondary">Here's what's happening across your LMS.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card p-6 delay-100">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-lg" style={{ backgroundColor: 'var(--bg-elevated)' }}>
              <Users size={20} style={{ color: 'var(--accent-blue)' }} />
            </div>
            <span className="badge badge-green">+{ADMIN_KPI.studentGrowth}%</span>
          </div>
          <div className="text-secondary text-sm mb-1">Total Students</div>
          <div className="text-heading">{ADMIN_KPI.totalStudents.toLocaleString()}</div>
        </div>
        
        <div className="card p-6 delay-100">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-lg" style={{ backgroundColor: 'var(--bg-elevated)' }}>
              <BookOpen size={20} style={{ color: 'var(--accent-purple)' }} />
            </div>
          </div>
          <div className="text-secondary text-sm mb-1">Active Courses</div>
          <div className="text-heading">{ADMIN_KPI.activeCourses}</div>
        </div>
        
        <div className="card p-6 delay-200">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-lg" style={{ backgroundColor: 'var(--bg-elevated)' }}>
              <Clock size={20} style={{ color: 'var(--accent-orange)' }} />
            </div>
          </div>
          <div className="text-secondary text-sm mb-1">Pending Assessments</div>
          <div className="text-heading">{ADMIN_KPI.pendingAssessments}</div>
        </div>
        
        <div className="card p-6 delay-200">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-lg" style={{ backgroundColor: 'var(--bg-elevated)' }}>
              <TrendingUp size={20} style={{ color: 'var(--accent-green)' }} />
            </div>
            <span className="badge badge-green">+{ADMIN_KPI.performanceChange}%</span>
          </div>
          <div className="text-secondary text-sm mb-1">Avg Performance</div>
          <div className="text-heading">{ADMIN_KPI.avgPerformance}%</div>
        </div>
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-title mb-6">Student Engagement</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ENGAGEMENT_CHART} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent-blue)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--accent-blue)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="week" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--text-primary)' }}
                />
                <Area type="monotone" dataKey="active" stroke="var(--accent-blue)" strokeWidth={2} fillOpacity={1} fill="url(#colorActive)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-title mb-6">Course Performance</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={COURSE_PERFORMANCE_CHART} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="course" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--text-primary)' }}
                  cursor={{ fill: 'var(--bg-hover)' }}
                />
                <Bar dataKey="avg" fill="var(--accent-purple)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Mini Charts & Student Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card p-6">
          <h3 className="text-title mb-6">Completion Rate</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={COMPLETION_RATE_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {COMPLETION_RATE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip contentStyle={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)' }} />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-title mb-6">Assignments</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={SUBMISSION_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {SUBMISSION_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[(index + 2) % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip contentStyle={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)' }} />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-6 flex flex-col justify-between">
          <h3 className="text-title mb-4">Student Activity</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 rounded-lg" style={{ backgroundColor: 'var(--bg-elevated)' }}>
              <span className="text-secondary">Active Students</span>
              <span className="font-medium">85%</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg" style={{ backgroundColor: 'var(--bg-elevated)' }}>
              <span className="text-secondary">Inactive Students</span>
              <span className="font-medium text-orange-400">15%</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg" style={{ backgroundColor: 'var(--bg-elevated)' }}>
              <span className="text-secondary">Avg Session Time</span>
              <span className="font-medium">42m</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg" style={{ backgroundColor: 'var(--bg-elevated)' }}>
              <span className="text-secondary">Completion Rate</span>
              <span className="font-medium" style={{ color: 'var(--accent-green)' }}>78%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Students Table */}
      <div className="card p-6 overflow-hidden">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-title">Recent Students</h3>
          <button className="btn btn-ghost btn-sm text-sm">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="data-table w-full text-left border-collapse">
            <thead>
              <tr className="border-b text-secondary text-sm" style={{ borderColor: 'var(--border)' }}>
                <th className="pb-3 font-medium">Student</th>
                <th className="pb-3 font-medium">ID</th>
                <th className="pb-3 font-medium">Progress</th>
                <th className="pb-3 font-medium">Performance</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {ADMIN_STUDENTS.slice(0, 5).map((student) => (
                <tr key={student.id} className="border-b hover:bg-[var(--bg-hover)] transition-colors" style={{ borderColor: 'var(--border)' }}>
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold" style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--accent-blue)' }}>
                        {student.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="font-medium text-primary">{student.name}</div>
                        <div className="text-xs text-secondary">{student.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 text-sm text-secondary">{student.id}</td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-elevated)' }}>
                        <div className="h-full rounded-full" style={{ width: `${student.progress}%`, backgroundColor: 'var(--accent-blue)' }} />
                      </div>
                      <span className="text-xs">{student.progress}%</span>
                    </div>
                  </td>
                  <td className="py-4 text-sm font-medium" style={{ color: student.performance >= 80 ? 'var(--accent-green)' : student.performance >= 60 ? 'var(--accent-orange)' : 'var(--accent-red, #ef4444)' }}>
                    {student.performance}%
                  </td>
                  <td className="py-4">
                    {student.status === 'active' && <span className="badge badge-green">Active</span>}
                    {student.status === 'at_risk' && <span className="badge badge-orange">At Risk</span>}
                    {student.status === 'inactive' && <span className="badge badge-grey">Inactive</span>}
                  </td>
                  <td className="py-4 text-right">
                    <button className="p-1 text-secondary hover:text-primary transition-colors">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
