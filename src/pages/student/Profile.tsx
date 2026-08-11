import React, { useState } from 'react';
import { User, Mail, Shield, BookOpen, Clock, Award, Key, Check, Save, Sun, Moon } from 'lucide-react';
import { useAuth } from '../../auth/AuthContext';
import { useTheme } from '../../context/ThemeContext';

export default function StudentProfile() {
  const { user } = useAuth();
  const { theme, setTheme, isDark } = useTheme();
  const [name, setName] = useState(user?.name || 'Prashant Kumar');
  const [email, setEmail] = useState(user?.email || 'student@eduflow.com');
  const [phone, setPhone] = useState('+1 (555) 349-2910');
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();

  return (
    <div className="animate-fade-in flex flex-col gap-6 w-full max-w-4xl mx-auto pb-10">
      {/* ── Page Header ────────────────────────────────────────────── */}
      <header>
        <h1 className="text-display" style={{ color: 'var(--text-primary)' }}>Student Profile & Settings</h1>
        <p className="text-subhead" style={{ marginTop: 2 }}>Manage your institutional credentials, profile info, and account preferences.</p>
      </header>

      {/* ── Profile Hero Card ──────────────────────────────────────── */}
      <section className="card p-6 flex flex-col sm:flex-row items-center gap-6">
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: '50%',
            background: 'rgba(57,168,65,0.15)',
            border: '2px solid rgba(57,168,65,0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.75rem',
            fontWeight: 800,
            color: 'var(--accent-green)',
            flexShrink: 0,
          }}
        >
          {initials}
        </div>

        <div className="flex-1 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 mb-1">
            <h2 className="text-title" style={{ fontSize: '1.25rem' }}>{name}</h2>
            <span className="badge badge-green">Verified Student</span>
          </div>
          <p className="text-caption mb-3" style={{ color: 'var(--text-secondary)' }}>
            Student ID: <span className="font-mono text-[var(--text-primary)]">STU-2024-8841</span> · B.S. Computer Science
          </p>

          <div className="flex flex-wrap gap-4 justify-center sm:justify-start text-caption">
            <span className="flex items-center gap-1.5" style={{ color: 'var(--text-secondary)' }}>
              <BookOpen size={14} color="var(--accent-blue)" /> 6 Active Courses
            </span>
            <span className="flex items-center gap-1.5" style={{ color: 'var(--text-secondary)' }}>
              <Award size={14} color="var(--accent-green)" /> 72% Avg Performance
            </span>
            <span className="flex items-center gap-1.5" style={{ color: 'var(--text-secondary)' }}>
              <Clock size={14} color="var(--accent-purple)" /> 42h Total Time
            </span>
          </div>
        </div>
      </section>

      {/* ── Appearance & Radial Wave Theme Selector ──────────────────── */}
      <section className="card p-6 flex flex-col gap-4">
        <div className="border-b border-[var(--border)] pb-3">
          <h3 className="text-heading">Interface Appearance & Theme</h3>
          <p className="text-caption">Select your preferred color mode. Switches activate the signature radial wave transition.</p>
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
      </section>

      {/* ── Personal Info Form ─────────────────────────────────────── */}
      <form onSubmit={handleSave} className="card p-6 flex flex-col gap-5">
        <div className="border-b border-[var(--border)] pb-3">
          <h3 className="text-heading">Personal Information</h3>
          <p className="text-caption">Update your contact information for institutional notifications.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-label" style={{ color: 'var(--text-secondary)' }}>Full Legal Name</label>
            <input 
              type="text" 
              value={name} 
              onChange={e => setName(e.target.value)}
              className="input-field" 
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-label" style={{ color: 'var(--text-secondary)' }}>Institutional Email</label>
            <input 
              type="email" 
              value={email} 
              onChange={e => setEmail(e.target.value)}
              className="input-field" 
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-label" style={{ color: 'var(--text-secondary)' }}>Contact Phone</label>
            <input 
              type="text" 
              value={phone} 
              onChange={e => setPhone(e.target.value)}
              className="input-field" 
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-label" style={{ color: 'var(--text-secondary)' }}>Academic Major</label>
            <input 
              type="text" 
              disabled 
              value="Computer Science & Systems Architecture"
              className="input-field" 
              style={{ opacity: 0.7, cursor: 'not-allowed' }}
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-3 border-t border-[var(--border)]">
          <button type="submit" className="btn btn-primary">
            {saved ? <><Check size={16} /> Changes Saved</> : <><Save size={16} /> Save Changes</>}
          </button>
        </div>
      </form>

      {/* ── Security & Authentication Card ─────────────────────────── */}
      <section className="card p-6 flex flex-col gap-4">
        <div className="border-b border-[var(--border)] pb-3">
          <h3 className="text-heading flex items-center gap-2">
            <Key size={16} color="var(--accent-green)" /> Security & Password
          </h3>
          <p className="text-caption">Protect your account with multi-factor authentication and strong credentials.</p>
        </div>

        <div className="flex items-center justify-between p-4 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]">
          <div>
            <div className="text-body font-semibold text-[var(--text-primary)]">Password Authentication</div>
            <div className="text-caption">Last rotated 30 days ago</div>
          </div>
          <button type="button" className="btn btn-secondary btn-sm">
            Change Password
          </button>
        </div>
      </section>
    </div>
  );
}

export { StudentProfile };
