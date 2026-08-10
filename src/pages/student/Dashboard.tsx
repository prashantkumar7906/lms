import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Clock, Activity, Flame, ChevronRight, CheckCircle2, PlayCircle, BookMarked, Code2 } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useAuth } from '../../auth/AuthContext';
import { COURSES } from '../../data/mockCourses';
import { PERFORMANCE_OVER_TIME, SUBJECT_PERFORMANCE, UPCOMING_ACTIVITIES } from '../../data/mockData';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  return (
    <div className="animate-fade-in flex flex-col gap-6 w-full max-w-7xl mx-auto pb-10">
      <header className="flex flex-col gap-1">
        <h1 className="text-display font-semibold text-[var(--text-primary)]">Good morning, {user?.name?.split(' ')[0] || 'Student'} 👋</h1>
        <p className="text-subhead text-[var(--text-secondary)]">Continue where you left off and keep your learning streak alive.</p>
      </header>

      {/* KPI Cards */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 delay-100">
        <div className="card flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="p-2 bg-[var(--bg-elevated)] rounded-md border border-[var(--border)]">
              <BookOpen className="w-5 h-5 text-[var(--accent-blue)]" />
            </div>
            <span className="badge badge-blue text-xs">Active</span>
          </div>
          <div>
            <h3 className="text-heading font-semibold">06</h3>
            <p className="text-caption text-[var(--text-secondary)]">Courses</p>
          </div>
        </div>
        <div className="card flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="p-2 bg-[var(--bg-elevated)] rounded-md border border-[var(--border)]">
              <Activity className="w-5 h-5 text-[var(--accent-green)]" />
            </div>
            <span className="text-xs font-medium text-[var(--accent-green)]">+5%</span>
          </div>
          <div>
            <h3 className="text-heading font-semibold">72%</h3>
            <p className="text-caption text-[var(--text-secondary)]">Avg Completion</p>
          </div>
        </div>
        <div className="card flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="p-2 bg-[var(--bg-elevated)] rounded-md border border-[var(--border)]">
              <Clock className="w-5 h-5 text-[var(--accent-purple)]" />
            </div>
          </div>
          <div>
            <h3 className="text-heading font-semibold">42h</h3>
            <p className="text-caption text-[var(--text-secondary)]">Learning Hours</p>
          </div>
        </div>
        <div className="card flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="p-2 bg-[var(--bg-elevated)] rounded-md border border-[var(--border)]">
              <Flame className="w-5 h-5 text-[var(--accent-orange)]" />
            </div>
          </div>
          <div>
            <h3 className="text-heading font-semibold">07 days</h3>
            <p className="text-caption text-[var(--text-secondary)]">Learning Streak</p>
          </div>
        </div>
      </section>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 delay-150">
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Continue Learning */}
          <section className="card-elevated flex flex-col md:flex-row gap-6 items-center">
            <div className="flex-1 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span className="badge badge-green">In Progress</span>
                <span className="text-caption text-[var(--text-secondary)]">Unit 3</span>
              </div>
              <div>
                <h2 className="text-title font-semibold mb-1">Python Programming Masterclass</h2>
                <p className="text-body text-[var(--text-secondary)]">Current Lesson: For Loops</p>
              </div>
              <div className="flex flex-col gap-2 mt-2">
                <div className="flex justify-between text-caption">
                  <span>72% Completed</span>
                  <span>18/25 Lessons</span>
                </div>
                <div className="w-full bg-[var(--bg-elevated)] h-2 rounded-full overflow-hidden">
                  <div className="bg-[var(--accent-green)] h-full rounded-full" style={{ width: '72%' }}></div>
                </div>
              </div>
              <div className="mt-2">
                <button 
                  onClick={() => navigate('/student/learning/c-001')}
                  className="btn btn-primary w-full md:w-auto"
                >
                  Continue Learning <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>
          </section>

          {/* Performance Chart */}
          <section className="card flex flex-col gap-4 delay-200">
            <h2 className="text-title font-semibold">Performance Over Time</h2>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={PERFORMANCE_OVER_TIME} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--accent-green)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--accent-green)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis dataKey="month" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border)', color: 'var(--text-primary)' }}
                    itemStyle={{ color: 'var(--text-primary)' }}
                  />
                  <Area type="monotone" dataKey="avg" stroke="var(--text-muted)" fill="transparent" strokeWidth={2} strokeDasharray="4 4" />
                  <Area type="monotone" dataKey="score" stroke="var(--accent-green)" fillOpacity={1} fill="url(#colorScore)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </section>
        </div>

        <div className="flex flex-col gap-6">
          {/* Upcoming Activity */}
          <section className="card flex flex-col gap-4 delay-200">
            <h2 className="text-title font-semibold">Upcoming Activity</h2>
            <div className="flex flex-col gap-4">
              {UPCOMING_ACTIVITIES.map((activity, idx) => (
                <div key={idx} className="flex gap-3 items-start border-b border-[var(--border)] pb-3 last:border-0 last:pb-0">
                  <div className="mt-1">
                    {activity.type === 'Assignment' ? (
                      <BookMarked className="w-5 h-5 text-[var(--accent-blue)]" />
                    ) : (
                      <CheckCircle2 className="w-5 h-5 text-[var(--accent-purple)]" />
                    )}
                  </div>
                  <div className="flex-1 flex flex-col gap-1">
                    <h4 className="text-body font-medium leading-tight">{activity.title}</h4>
                    <span className="text-caption text-[var(--text-secondary)]">{activity.course}</span>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`badge ${activity.type === 'Assignment' ? 'badge-blue' : 'badge-purple'} text-[10px]`}>
                        {activity.type}
                      </span>
                      <span className="text-[10px] text-[var(--accent-orange)] font-medium">Due in {activity.daysLeft} days</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Subject Performance */}
          <section className="card flex flex-col gap-4 delay-250">
            <h2 className="text-title font-semibold">Subject Performance</h2>
            <div className="flex flex-col gap-4">
              {SUBJECT_PERFORMANCE.map((subject, idx) => (
                <div key={idx} className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-center text-body">
                    <span className="font-medium">{subject.subject}</span>
                    <span className="font-semibold text-[var(--accent-green)]">{subject.score}%</span>
                  </div>
                  <div className="w-full bg-[var(--bg-elevated)] h-2 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full bg-[var(--accent-green)]" 
                      style={{ width: `${subject.score}%` }}
                    ></div>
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
