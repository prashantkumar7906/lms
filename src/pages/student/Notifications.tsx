import React, { useState } from 'react';
import { Bell, AlertTriangle, CheckCircle2, Info, Check } from 'lucide-react';
import { STUDENT_NOTIFICATIONS } from '../../data/mockData';

export default function StudentNotifications() {
  const [filter, setFilter] = useState('All');
  
  const getIcon = (type: string) => {
    switch(type) {
      case 'warning':
      case 'alert': return <AlertTriangle size={17} color="var(--accent-orange)" />;
      case 'success':
      case 'grade': return <CheckCircle2 size={17} color="var(--accent-green)" />;
      case 'error': return <AlertTriangle size={17} color="var(--accent-red)" />;
      default: return <Info size={17} color="var(--accent-blue)" />;
    }
  };

  const filtered = STUDENT_NOTIFICATIONS.filter(n => {
    if (filter === 'Unread') return !n.read;
    if (filter === 'Assignments') return n.type === 'warning';
    return true;
  });

  return (
    <div className="animate-fade-in flex flex-col gap-6 w-full max-w-4xl mx-auto pb-10">
      {/* ── Page Header ────────────────────────────────────────────── */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-display" style={{ color: 'var(--text-primary)' }}>Notifications & Announcements</h1>
          <p className="text-subhead" style={{ marginTop: 2 }}>Stay updated with course submissions, grade dispatches, and faculty notices.</p>
        </div>
        <button className="btn btn-secondary btn-sm flex items-center gap-2">
          <Check size={14} /> Mark All Read
        </button>
      </header>

      {/* ── Status Tabs ────────────────────────────────────────────── */}
      <div className="flex gap-2 border-b border-[var(--border)] overflow-x-auto">
        {['All', 'Unread', 'Assignments'].map(tab => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className="btn btn-ghost"
            style={{
              borderRadius: 0,
              padding: '10px 18px',
              borderBottom: filter === tab ? '2px solid var(--accent-green)' : '2px solid transparent',
              color: filter === tab ? 'var(--text-primary)' : 'var(--text-muted)',
              fontWeight: filter === tab ? 600 : 400,
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* ── Notification List ──────────────────────────────────────── */}
      <div className="flex flex-col gap-3">
        {filtered.map((notif) => {
          const isUnread = !notif.read;
          return (
            <div
              key={notif.id}
              className="card p-4.5 flex gap-3.5 items-start"
              style={{
                borderLeft: isUnread ? '3px solid var(--accent-green)' : '3px solid transparent',
                background: isUnread ? 'var(--bg-elevated)' : 'var(--bg-surface)',
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  marginTop: 2,
                }}
              >
                {getIcon(notif.type)}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start gap-3">
                  <h3
                    className="text-body font-semibold text-[var(--text-primary)]"
                    style={{ fontSize: '0.875rem' }}
                  >
                    {notif.title}
                  </h3>
                  <span className="text-caption text-[var(--text-muted)] whitespace-nowrap">
                    {new Date(notif.date).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-caption mt-1" style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {notif.body}
                </p>
                {notif.course && (
                  <div className="mt-2.5">
                    <span className="badge badge-grey">{notif.course}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
