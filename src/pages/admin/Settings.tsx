import React, { useState } from 'react';
import { Settings, Shield, Bell, Eye, Save, Check, Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export default function AdminSettings() {
  const { theme, setTheme, isDark } = useTheme();
  const [activeTab, setActiveTab] = useState('general');
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="animate-fade-in flex flex-col gap-6 w-full max-w-5xl mx-auto pb-10">
      {/* ── Page Header ────────────────────────────────────────────── */}
      <header>
        <h1 className="text-display" style={{ color: 'var(--text-primary)' }}>System & Security Settings</h1>
        <p className="text-subhead" style={{ marginTop: 2 }}>Configure institutional branding, appearance themes, authentication policies, and notifications.</p>
      </header>

      {/* ── Settings Layout (Sidebar Tabs + Content) ────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
        
        {/* Navigation Column */}
        <div className="card p-2 flex flex-col gap-1">
          {[
            { id: 'general', label: 'General Institution', icon: <Settings size={16} /> },
            { id: 'appearance', label: 'Appearance & Theme', icon: <Eye size={16} /> },
            { id: 'security', label: 'Security & Auth', icon: <Shield size={16} /> },
            { id: 'notifications', label: 'Email Triggers', icon: <Bell size={16} /> },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="btn btn-ghost w-full justify-start text-left"
              style={{
                borderRadius: 'var(--radius-sm)',
                padding: '8px 12px',
                background: activeTab === tab.id ? 'var(--bg-elevated)' : 'transparent',
                color: activeTab === tab.id ? 'var(--accent-green)' : 'var(--text-secondary)',
                fontWeight: activeTab === tab.id ? 600 : 400,
              }}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Form Container */}
        <div className="md:col-span-3 card p-6">
          <form onSubmit={handleSave} className="flex flex-col gap-5">
            {activeTab === 'general' && (
              <>
                <div className="border-b border-[var(--border)] pb-3">
                  <h3 className="text-heading">Institutional Configuration</h3>
                  <p className="text-caption">Organization name, primary contact, and default timezones.</p>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-label" style={{ color: 'var(--text-secondary)' }}>Organization / Campus Name</label>
                    <input type="text" defaultValue="Nexora Institute of Technology" className="input-field" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-label" style={{ color: 'var(--text-secondary)' }}>Support Email</label>
                      <input type="email" defaultValue="support@nexora.edu" className="input-field" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-label" style={{ color: 'var(--text-secondary)' }}>Platform Timezone</label>
                      <select className="input-field" defaultValue="UTC-5">
                        <option value="UTC-5">Eastern Time (US & Canada)</option>
                        <option value="UTC+0">UTC / GMT</option>
                        <option value="UTC+5.5">India Standard Time (IST)</option>
                      </select>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeTab === 'appearance' && (
              <>
                <div className="border-b border-[var(--border)] pb-3">
                  <h3 className="text-heading">Global Theme & Wave Transition</h3>
                  <p className="text-caption">Switch the global theme. Origin calculates from click coordinates and sweeps across the viewport.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={(e) => setTheme('dark', e)}
                    className="p-4 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer"
                    style={{
                      background: isDark ? 'var(--bg-elevated)' : 'transparent',
                      borderColor: isDark ? 'var(--accent-green)' : 'var(--border)',
                      boxShadow: isDark ? 'var(--shadow-card)' : 'none',
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#0b111c] border border-[#1c283c] flex items-center justify-center text-[var(--accent-green)]">
                        <Moon size={18} />
                      </div>
                      <div>
                        <div className="text-body font-semibold text-[var(--text-primary)]">Dark Mode</div>
                        <div className="text-caption" style={{ color: 'var(--text-muted)' }}>High contrast canvas (#050912)</div>
                      </div>
                    </div>
                    {isDark && <Check size={18} color="var(--accent-green)" />}
                  </button>

                  <button
                    type="button"
                    onClick={(e) => setTheme('light', e)}
                    className="p-4 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer"
                    style={{
                      background: !isDark ? 'var(--bg-elevated)' : 'transparent',
                      borderColor: !isDark ? 'var(--accent-green)' : 'var(--border)',
                      boxShadow: !isDark ? 'var(--shadow-card)' : 'none',
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white border border-[#cbd4cb] flex items-center justify-center text-[var(--accent-orange)]">
                        <Sun size={18} />
                      </div>
                      <div>
                        <div className="text-body font-semibold text-[var(--text-primary)]">Light Mode</div>
                        <div className="text-caption" style={{ color: 'var(--text-muted)' }}>Crisp editorial canvas (#F5F7F4)</div>
                      </div>
                    </div>
                    {!isDark && <Check size={18} color="var(--accent-green)" />}
                  </button>
                </div>
              </>
            )}

            {activeTab === 'security' && (
              <>
                <div className="border-b border-[var(--border)] pb-3">
                  <h3 className="text-heading">Authentication & Access Policies</h3>
                  <p className="text-caption">Configure multi-factor policies and session lifetime limits.</p>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border)]">
                    <div>
                      <div className="text-body font-semibold text-[var(--text-primary)]">Enforce 2FA for Instructors</div>
                      <div className="text-caption">Mandatory TOTP authenticator verification</div>
                    </div>
                    <input type="checkbox" defaultChecked className="accent-[var(--accent-green)] w-4 h-4 cursor-pointer" />
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border)]">
                    <div>
                      <div className="text-body font-semibold text-[var(--text-primary)]">Session Idle Timeout</div>
                      <div className="text-caption">Auto-logout inactive sessions after 60 minutes</div>
                    </div>
                    <input type="checkbox" defaultChecked className="accent-[var(--accent-green)] w-4 h-4 cursor-pointer" />
                  </div>
                </div>
              </>
            )}

            {activeTab === 'notifications' && (
              <>
                <div className="border-b border-[var(--border)] pb-3">
                  <h3 className="text-heading">Automated Email Notifications</h3>
                  <p className="text-caption">Trigger emails for critical assignment deadlines and at-risk alerts.</p>
                </div>

                <div className="flex flex-col gap-3">
                  {[
                    { label: 'Upcoming Assignment Alerts (24h before due date)', defaultChecked: true },
                    { label: 'At-Risk Student Performance Warning to Faculty', defaultChecked: true },
                    { label: 'Assessment Score Grade Publication to Students', defaultChecked: true },
                    { label: 'Weekly Cohort Progress Summary to Administrators', defaultChecked: false },
                  ].map((item, i) => (
                    <label key={i} className="flex items-center justify-between p-3 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border)] cursor-pointer">
                      <span className="text-body text-[var(--text-primary)]">{item.label}</span>
                      <input type="checkbox" defaultChecked={item.defaultChecked} className="accent-[var(--accent-green)] w-4 h-4" />
                    </label>
                  ))}
                </div>
              </>
            )}

            <div className="flex justify-end gap-3 pt-4 border-t border-[var(--border)] mt-2">
              <button type="submit" className="btn btn-primary">
                {saved ? <><Check size={16} /> Saved Successfully</> : <><Save size={16} /> Save Changes</>}
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
}

export { AdminSettings };
