import React, { useState } from 'react';
import { Settings as SettingsIcon, User, Shield, Bell, Layout } from 'lucide-react';
import { useAuth } from '../../auth/AuthContext';

export default function Settings() {
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState('general');

  const menuItems = [
    { id: 'general', label: 'General', icon: <SettingsIcon className="w-5 h-5" /> },
    { id: 'account', label: 'Account', icon: <User className="w-5 h-5" /> },
    { id: 'security', label: 'Security', icon: <Shield className="w-5 h-5" /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell className="w-5 h-5" /> },
    { id: 'appearance', label: 'Appearance', icon: <Layout className="w-5 h-5" /> }
  ];

  return (
    <div className="animate-fade-in space-y-6">
      <h1 className="text-heading text-2xl font-bold text-[var(--text-primary)]">Settings</h1>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-64 space-y-1">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className="btn btn-ghost"
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 14px',
                borderRadius: 10,
                justifyContent: 'flex-start',
                background: activeSection === item.id ? 'rgba(57,168,65,0.1)' : 'transparent',
                color: activeSection === item.id ? 'var(--accent-green)' : 'var(--text-secondary)',
                fontWeight: activeSection === item.id ? 600 : 400,
              }}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex-1">
          {activeSection === 'general' && (
            <div className="card p-6 space-y-6">
              <h2 className="text-lg font-bold text-[var(--text-primary)] border-b border-[var(--border-light)] pb-2">General Settings</h2>
              <div className="space-y-4 max-w-md">
                <div>
                  <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Platform Name</label>
                  <input type="text" className="input-field w-full" defaultValue="EduFlow LMS" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Academic Year</label>
                    <select className="input-field w-full">
                      <option>2023-2024</option>
                      <option>2024-2025</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Semester</label>
                    <select className="input-field w-full">
                      <option>Fall</option>
                      <option>Spring</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Timezone</label>
                  <select className="input-field w-full">
                    <option>UTC-8 (Pacific)</option>
                    <option>UTC-5 (Eastern)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Language</label>
                  <select className="input-field w-full">
                    <option>English</option>
                    <option>Spanish</option>
                  </select>
                </div>
                <button className="btn btn-primary mt-4">Save Changes</button>
              </div>
            </div>
          )}

          {activeSection === 'account' && (
            <div className="card p-6 space-y-6">
              <h2 className="text-lg font-bold text-[var(--text-primary)] border-b border-[var(--border-light)] pb-2">Account Settings</h2>
              <div className="space-y-4 max-w-md">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-[var(--bg-elevated)] border-2 border-[var(--accent-green)] flex items-center justify-center text-xl text-[var(--text-primary)]">
                    {user?.name?.charAt(0) || 'A'}
                  </div>
                  <div>
                    <h3 className="font-bold text-[var(--text-primary)]">{user?.name || 'Admin User'}</h3>
                    <p className="text-sm text-[var(--text-secondary)]">{user?.email || 'admin@eduflow.com'}</p>
                    <span className="badge badge-purple mt-1 inline-block">Administrator</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Name</label>
                  <input type="text" className="input-field w-full" defaultValue={user?.name || 'Admin User'} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Email</label>
                  <input type="email" className="input-field w-full" defaultValue={user?.email || 'admin@eduflow.com'} />
                </div>
                <div className="pt-4 border-t border-[var(--border-light)]">
                  <h4 className="text-sm font-bold text-[var(--text-primary)] mb-3">Change Password</h4>
                  <div className="space-y-3">
                    <input type="password" placeholder="Current Password" className="input-field w-full" />
                    <input type="password" placeholder="New Password" className="input-field w-full" />
                    <input type="password" placeholder="Confirm New Password" className="input-field w-full" />
                  </div>
                </div>
                <button className="btn btn-primary mt-4">Save Account Info</button>
              </div>
            </div>
          )}

          {activeSection === 'security' && (
            <div className="card p-6 space-y-6">
              <h2 className="text-lg font-bold text-[var(--text-primary)] border-b border-[var(--border-light)] pb-2">Security Settings</h2>
              <div className="space-y-6 max-w-md">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-[var(--text-primary)]">Two-Factor Authentication</h4>
                    <p className="text-sm text-[var(--text-secondary)]">Require 2FA for all admin accounts</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-[var(--bg-elevated)] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--accent-green)]"></div>
                  </label>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Session Timeout</label>
                  <select className="input-field w-full">
                    <option>15 minutes</option>
                    <option>30 minutes</option>
                    <option>1 hour</option>
                    <option>Never</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Max Login Attempts</label>
                  <select className="input-field w-full">
                    <option>3 attempts</option>
                    <option>5 attempts</option>
                    <option>10 attempts</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'notifications' && (
            <div className="card p-6 space-y-6">
              <h2 className="text-lg font-bold text-[var(--text-primary)] border-b border-[var(--border-light)] pb-2">Email Notifications</h2>
              <div className="space-y-4 max-w-md">
                {[
                  'New student enrollment',
                  'Assignment submitted',
                  'Assessment completed',
                  'Low performance alerts',
                  'System updates'
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-sm text-[var(--text-primary)]">{item}</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked={i % 2 === 0} />
                      <div className="w-9 h-5 bg-[var(--bg-elevated)] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[var(--accent-green)]"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'appearance' && (
            <div className="card p-6">
              <h2 className="text-lg font-bold text-[var(--text-primary)] border-b border-[var(--border-light)] pb-2 mb-6">Appearance Settings</h2>
              <p className="text-sm text-[var(--text-secondary)]">Theme configuration is managed via global CSS variables in the current implementation.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
