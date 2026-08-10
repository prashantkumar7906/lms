import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { BookOpen, CheckCircle, Clock, Award, TrendingUp } from 'lucide-react';
import { PERFORMANCE_OVER_TIME, SUBJECT_PERFORMANCE } from '../../data/mockData';

// Mock detailed progress data
const COURSE_PROGRESS = [
  { id: 'c1', title: 'Python Programming Masterclass', progress: 72, lastActive: '2 days ago' },
  { id: 'c2', title: 'Data Structures & Algorithms', progress: 45, lastActive: '1 week ago' },
  { id: 'c3', title: 'Web Development Bootcamp', progress: 90, lastActive: 'Yesterday' },
  { id: 'c4', title: 'Database Design and SQL', progress: 15, lastActive: '3 weeks ago' },
];

export default function Progress() {
  return (
    <div className="animate-fade-in flex flex-col gap-6 w-full max-w-7xl mx-auto pb-10">
      <header className="flex flex-col gap-1">
        <h1 className="text-display font-semibold text-[var(--text-primary)]">My Progress</h1>
        <p className="text-subhead text-[var(--text-secondary)]">Track your learning journey and performance analytics.</p>
      </header>

      {/* Top Summary */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 delay-100">
        <div className="card-elevated flex flex-col items-center justify-center p-8 md:col-span-1">
          <div className="relative w-40 h-40 flex items-center justify-center">
            {/* Simple CSS circular progress */}
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" fill="none" stroke="var(--bg-elevated)" strokeWidth="8" />
              <circle cx="50" cy="50" r="45" fill="none" stroke="var(--accent-green)" strokeWidth="8" strokeDasharray={`${72 * 2.83} 283`} strokeLinecap="round" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-bold text-[var(--text-primary)]">72%</span>
              <span className="text-xs text-[var(--text-secondary)] uppercase tracking-wide font-medium mt-1">Overall</span>
            </div>
          </div>
        </div>

        <div className="md:col-span-2 grid grid-cols-2 gap-4">
          <div className="card flex flex-col gap-3 justify-center">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[var(--accent-blue)]/10 rounded-lg text-[var(--accent-blue)]">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-heading font-semibold">122</h3>
                <p className="text-caption text-[var(--text-secondary)]">Lessons Completed</p>
              </div>
            </div>
          </div>
          <div className="card flex flex-col gap-3 justify-center">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[var(--accent-purple)]/10 rounded-lg text-[var(--accent-purple)]">
                <CheckCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-heading font-semibold">4</h3>
                <p className="text-caption text-[var(--text-secondary)]">Assignments Done</p>
              </div>
            </div>
          </div>
          <div className="card flex flex-col gap-3 justify-center">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[var(--accent-orange)]/10 rounded-lg text-[var(--accent-orange)]">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-heading font-semibold">4</h3>
                <p className="text-caption text-[var(--text-secondary)]">Assessments Passed</p>
              </div>
            </div>
          </div>
          <div className="card flex flex-col gap-3 justify-center">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[var(--accent-green)]/10 rounded-lg text-[var(--accent-green)]">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-heading font-semibold">42h</h3>
                <p className="text-caption text-[var(--text-secondary)]">Total Learning Time</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 delay-150">
        {/* Course Completion Section */}
        <section className="card flex flex-col gap-5">
          <div className="flex justify-between items-center">
            <h2 className="text-title font-semibold">Course Progress</h2>
            <button className="text-sm text-[var(--accent-blue)] hover:underline">Sort by Progress</button>
          </div>
          <div className="flex flex-col gap-5">
            {COURSE_PROGRESS.sort((a,b) => b.progress - a.progress).map((course) => (
              <div key={course.id} className="flex flex-col gap-2">
                <div className="flex justify-between items-start">
                  <div className="flex flex-col">
                    <h4 className="text-body font-medium">{course.title}</h4>
                    <span className="text-xs text-[var(--text-secondary)]">Last active {course.lastActive}</span>
                  </div>
                  <span className="text-sm font-semibold">{course.progress}%</span>
                </div>
                <div className="w-full bg-[var(--bg-elevated)] h-2 rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full bg-[var(--accent-blue)] transition-all duration-1000" 
                    style={{ width: `${course.progress}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skill Performance */}
        <section className="card flex flex-col gap-5">
          <h2 className="text-title font-semibold flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[var(--accent-green)]" /> Skill Performance
          </h2>
          <div className="flex flex-col gap-4 flex-1 justify-center">
            {SUBJECT_PERFORMANCE.map((subject, idx) => (
              <div key={idx} className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-medium">{subject.subject}</span>
                  <span className="font-semibold text-[var(--accent-green)]">{subject.score}%</span>
                </div>
                <div className="w-full bg-[var(--bg-elevated)] h-2.5 rounded-full overflow-hidden">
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

      {/* Performance Over Time Chart */}
      <section className="card flex flex-col gap-4 delay-200">
        <h2 className="text-title font-semibold">Performance History</h2>
        <div className="h-80 w-full mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={PERFORMANCE_OVER_TIME} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorScore2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--accent-purple)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="var(--accent-purple)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="month" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border)', color: 'var(--text-primary)', borderRadius: '8px' }}
                itemStyle={{ color: 'var(--text-primary)' }}
              />
              <Area type="monotone" dataKey="avg" name="Class Average" stroke="var(--text-muted)" fill="transparent" strokeWidth={2} strokeDasharray="4 4" />
              <Area type="monotone" dataKey="score" name="Your Score" stroke="var(--accent-purple)" fillOpacity={1} fill="url(#colorScore2)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
