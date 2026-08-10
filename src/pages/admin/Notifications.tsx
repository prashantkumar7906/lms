import { useState } from 'react';
import { Bell, Check, AlertCircle, Info, Mail, X } from 'lucide-react';
import { ADMIN_NOTIFICATIONS } from '../../data/mockData';

export default function Notifications() {
  const [activeTab, setActiveTab] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const notifications = ADMIN_NOTIFICATIONS || [
    { id: 1, type: 'alert', title: 'System Maintenance', body: 'Scheduled for tonight at 2 AM.', time: '1h ago', unread: true },
    { id: 2, type: 'info', title: 'New Course Added', body: 'Advanced React has been published.', time: '3h ago', unread: false },
  ];

  const getIcon = (type: string) => {
    if (type === 'alert') return <AlertCircle size={18} color="var(--accent-orange)" />;
    if (type === 'info') return <Info size={18} color="var(--accent-blue)" />;
    return <Bell size={18} color="var(--text-secondary)" />;
  };

  const tabs = ['all', 'unread', 'system', 'alerts'];

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 className="text-title" style={{ color: 'var(--text-primary)' }}>Notifications</h1>
          <p className="text-body" style={{ color: 'var(--text-secondary)', marginTop: 4 }}>Manage and send platform notifications</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-secondary btn-sm">
            <Check size={14} /> Mark All Read
          </button>
          <button onClick={() => setIsModalOpen(true)} className="btn btn-primary btn-sm">
            <Mail size={14} /> Send Notification
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid var(--border)' }}>
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="btn btn-ghost"
            style={{
              borderRadius: 0,
              padding: '10px 16px',
              borderBottom: activeTab === tab ? '2px solid var(--accent-green)' : '2px solid transparent',
              color: activeTab === tab ? 'var(--text-primary)' : 'var(--text-secondary)',
              fontWeight: activeTab === tab ? 600 : 400,
              textTransform: 'capitalize',
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Notification list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {notifications.map((notif: any) => {
          const isUnread = !notif.read;
          return (
            <div
              key={notif.id}
              className="card"
              style={{
                padding: '16px 20px',
                display: 'flex',
                gap: 14,
                borderLeft: isUnread ? '3px solid var(--accent-green)' : '3px solid transparent',
                background: isUnread ? 'var(--bg-elevated)' : undefined,
              }}
            >
              <div style={{ marginTop: 2 }}>{getIcon(notif.type)}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                  <div
                    className="text-body"
                    style={{ fontWeight: isUnread ? 600 : 400, color: isUnread ? 'var(--text-primary)' : 'var(--text-secondary)' }}
                  >
                    {notif.title}
                  </div>
                  <span className="text-caption" style={{ color: 'var(--text-muted)', flexShrink: 0 }}>
                    {notif.date ? new Date(notif.date).toLocaleDateString() : (notif.time || '')}
                  </span>
                </div>
                <p className="text-body" style={{ color: 'var(--text-secondary)', marginTop: 4 }}>{notif.body}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Send modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()} style={{ padding: 28 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h2 className="text-heading" style={{ color: 'var(--text-primary)' }}>Send Notification</h2>
              <button className="btn btn-ghost btn-sm" onClick={() => setIsModalOpen(false)} style={{ padding: 6 }}><X size={16} /></button>
            </div>
            <form onSubmit={e => { e.preventDefault(); setIsModalOpen(false); }} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label className="text-label" style={{ display: 'block', marginBottom: 6, color: 'var(--text-secondary)' }}>Recipient</label>
                <select className="input-field">
                  <option>All Students</option>
                  <option>Specific Course</option>
                  <option>Specific Student</option>
                </select>
              </div>
              <div>
                <label className="text-label" style={{ display: 'block', marginBottom: 6, color: 'var(--text-secondary)' }}>Title</label>
                <input className="input-field" type="text" required placeholder="e.g. Assignment Deadline Reminder" />
              </div>
              <div>
                <label className="text-label" style={{ display: 'block', marginBottom: 6, color: 'var(--text-secondary)' }}>Message</label>
                <textarea className="input-field" required placeholder="Enter your message..." style={{ height: 100, resize: 'none' }} />
              </div>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', paddingTop: 8 }}>
                <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Send Notification</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
