import React, { useState } from 'react';
import { Send, Bell, Plus, X, Megaphone, Check } from 'lucide-react';
import { ADMIN_NOTIFICATIONS } from '../../data/mockData';

export default function AdminNotifications() {
  const [isBroadcastModalOpen, setIsBroadcastModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [targetCohort, setTargetCohort] = useState('All Students');
  const [sent, setSent] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setIsBroadcastModalOpen(false);
      setTitle('');
      setMessage('');
    }, 1200);
  };

  return (
    <div className="animate-fade-in flex flex-col gap-6 w-full max-w-5xl mx-auto pb-10">
      {/* ── Page Header ────────────────────────────────────────────── */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-display" style={{ color: 'var(--text-primary)' }}>Broadcast Notifications</h1>
          <p className="text-subhead" style={{ marginTop: 2 }}>Dispatch campus announcements, system maintenance alerts, and deadline reminders.</p>
        </div>
        <button
          onClick={() => setIsBroadcastModalOpen(true)}
          className="btn btn-primary btn-sm flex items-center gap-2"
        >
          <Megaphone size={16} /> Broadcast Notice
        </button>
      </header>

      {/* ── Notification History List ──────────────────────────────── */}
      <div className="flex flex-col gap-3">
        {ADMIN_NOTIFICATIONS.map((notif) => (
          <div key={notif.id} className="card p-4.5 flex gap-3.5 items-start">
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 8,
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                marginTop: 2,
              }}
            >
              <Megaphone size={16} color="var(--accent-green)" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start gap-3">
                <h3 className="text-body font-semibold text-[var(--text-primary)]" style={{ fontSize: '0.875rem' }}>
                  {notif.title}
                </h3>
                <span className="text-caption text-[var(--text-muted)] whitespace-nowrap">
                  {new Date(notif.date).toLocaleDateString()}
                </span>
              </div>
              <p className="text-caption mt-1" style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {notif.body}
              </p>
              <div className="mt-2 flex items-center gap-2">
                <span className="badge badge-grey">Target: All Enrolled</span>
                <span className="badge badge-green">Delivered (1,248)</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Broadcast Modal ────────────────────────────────────────── */}
      {isBroadcastModalOpen && (
        <div className="modal-overlay" onClick={() => setIsBroadcastModalOpen(false)}>
          <div className="modal-box p-6" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-start border-b border-[var(--border)] pb-4 mb-5">
              <h2 className="text-title" style={{ fontSize: '1.25rem' }}>Dispatch Campus Announcement</h2>
              <button onClick={() => setIsBroadcastModalOpen(false)} className="btn btn-ghost btn-sm" style={{ padding: 4 }}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSend} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-label" style={{ color: 'var(--text-secondary)' }}>Target Audience</label>
                <select
                  value={targetCohort}
                  onChange={e => setTargetCohort(e.target.value)}
                  className="input-field"
                >
                  <option value="All Students">All Enrolled Students (1,248)</option>
                  <option value="CS-101 Cohort">Python Programming Cohort (420)</option>
                  <option value="At Risk">At-Risk Intervention Group (24)</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-label" style={{ color: 'var(--text-secondary)' }}>Subject Title</label>
                <input
                  type="text"
                  placeholder="e.g. Scheduled Platform Upgrade & Maintenance"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="input-field"
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-label" style={{ color: 'var(--text-secondary)' }}>Announcement Body</label>
                <textarea
                  rows={4}
                  placeholder="Detailed notification message..."
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  className="input-field resize-none"
                  required
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[var(--border)] mt-2">
                <button type="button" onClick={() => setIsBroadcastModalOpen(false)} className="btn btn-ghost">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {sent ? <><Check size={16} /> Broadcast Dispatched!</> : <><Send size={16} /> Send Broadcast</>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
