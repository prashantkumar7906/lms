import React, { useState } from 'react';
import { Bell, AlertTriangle, CheckCircle, Info, Check } from 'lucide-react';

const MOCK_NOTIFICATIONS = [
  { id: 1, type: 'assignment', title: 'Assignment Due Tomorrow', body: 'Python Functions assignment is due on Oct 25 at 11:59 PM.', course: 'Python Programming', time: '2 hours ago', unread: true },
  { id: 2, type: 'grade', title: 'Grade Published', body: 'Your Midterm Assessment has been graded. You scored 92%.', course: 'Data Structures', time: '5 hours ago', unread: true },
  { id: 3, type: 'system', title: 'System Maintenance', body: 'LMS will be down for maintenance on Sunday 2AM-4AM EST.', course: 'System', time: '1 day ago', unread: false },
  { id: 4, type: 'course', title: 'New Module Available', body: 'Unit 4: Object Oriented Programming is now unlocked.', course: 'Python Programming', time: '2 days ago', unread: false },
  { id: 5, type: 'alert', title: 'Missed Deadline', body: 'You missed the deadline for HTML Basics Quiz.', course: 'Web Development', time: '3 days ago', unread: false },
];

export default function Notifications() {
  const [filter, setFilter] = useState('All');
  
  const getIcon = (type: string) => {
    switch(type) {
      case 'assignment': return <Bell className="w-5 h-5 text-blue-400" />;
      case 'grade': return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'alert': return <AlertTriangle className="w-5 h-5 text-red-400" />;
      default: return <Info className="w-5 h-5 text-gray-400" />;
    }
  };

  const filtered = MOCK_NOTIFICATIONS.filter(n => {
    if (filter === 'Unread') return n.unread;
    if (filter === 'Assignments') return n.type === 'assignment';
    return true;
  });

  return (
    <div className="animate-fade-in flex flex-col gap-6 w-full max-w-4xl mx-auto pb-10">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-display font-semibold text-[var(--text-primary)]">Notifications</h1>
          <p className="text-subhead text-[var(--text-secondary)]">Stay updated with course announcements and alerts.</p>
        </div>
        <button className="btn btn-ghost text-sm flex items-center gap-2">
          <Check className="w-4 h-4" /> Mark all as read
        </button>
      </header>

      <div className="flex gap-2 border-b border-[var(--border)] overflow-x-auto hide-scrollbar pb-px delay-100">
        {['All', 'Unread', 'Assignments', 'System'].map(tab => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${filter === tab ? 'border-[var(--accent-blue)] text-[var(--accent-blue)]' : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3 delay-150">
        {filtered.length > 0 ? filtered.map((notif) => (
          <div key={notif.id} className={`card p-4 md:p-5 flex gap-4 items-start relative overflow-hidden ${notif.unread ? 'bg-[var(--bg-surface)]' : 'bg-[var(--bg-base)] border-[var(--bg-elevated)]'}`}>
            {notif.unread && <div className="absolute left-0 top-0 bottom-0 w-1 bg-[var(--accent-blue)]"></div>}
            
            <div className={`p-2.5 rounded-full shrink-0 ${notif.unread ? 'bg-[var(--bg-elevated)]' : 'bg-[var(--bg-base)]'}`}>
              {getIcon(notif.type)}
            </div>
            
            <div className="flex flex-col gap-1 flex-1">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                <h3 className={`text-body font-semibold ${notif.unread ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'}`}>
                  {notif.title}
                </h3>
                <span className="text-xs text-[var(--text-muted)] whitespace-nowrap">{notif.time}</span>
              </div>
              <p className={`text-sm ${notif.unread ? 'text-[var(--text-secondary)]' : 'text-[var(--text-muted)]'}`}>
                {notif.body}
              </p>
              <div className="mt-2">
                <span className="badge badge-grey text-[10px]">{notif.course}</span>
              </div>
            </div>

            {notif.unread && (
              <div className="w-2.5 h-2.5 rounded-full bg-[var(--accent-blue)] shrink-0 mt-2"></div>
            )}
          </div>
        )) : (
          <div className="card p-12 text-center flex flex-col items-center justify-center text-[var(--text-secondary)]">
            <Bell className="w-12 h-12 text-[var(--text-muted)] mb-4" />
            <p>No notifications found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
