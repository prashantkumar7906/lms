import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import { GraduationCap, ArrowRight, Shield, User, Lock, Mail, Sparkles, CheckCircle2 } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as any)?.from?.pathname;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const success = await login(email, password);
      if (success) {
        if (from) {
          navigate(from, { replace: true });
        } else {
          navigate(email.includes('admin') ? '/admin/dashboard' : '/student/dashboard', { replace: true });
        }
      } else {
        setError('Invalid credentials. Use one of the 1-click demo accounts below.');
      }
    } catch (err) {
      setError('An error occurred during authentication.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async (type: 'student' | 'admin') => {
    const demoEmail = type === 'admin' ? 'admin@eduflow.com' : 'student@eduflow.com';
    const demoPass = 'password';
    setEmail(demoEmail);
    setPassword(demoPass);
    setLoading(true);

    try {
      await login(demoEmail, demoPass);
      navigate(type === 'admin' ? '/admin/dashboard' : '/student/dashboard', { replace: true });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-base)] flex flex-col md:flex-row animate-fade-in">
      {/* Left Feature Showcase Banner */}
      <div
        className="hidden md:flex flex-1 flex-col justify-between p-12 lg:p-16 border-r border-[var(--border)] relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, rgba(17,29,48,0.7) 0%, rgba(5,9,18,0.95) 100%)',
        }}
      >
        {/* Subtle ambient blur */}
        <div
          style={{
            position: 'absolute',
            top: '20%',
            left: '10%',
            width: 320,
            height: 320,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(57,168,65,0.1) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        {/* Brand Header */}
        <div className="flex items-center gap-3 z-10">
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              background: 'var(--accent-green)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 10px rgba(57,168,65,0.35)',
            }}
          >
            <GraduationCap size={22} color="#ffffff" strokeWidth={2.2} />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '1.125rem', color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
              EduFlow
            </div>
            <div style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
              Next-Gen LMS
            </div>
          </div>
        </div>

        {/* Central Vision Copy */}
        <div className="max-w-md flex flex-col gap-5 z-10 my-auto">
          <div className="badge badge-green self-start">Growly × Modern SaaS</div>
          <h1 className="text-display" style={{ fontSize: '2.25rem', lineHeight: 1.2 }}>
            Engineering mastery through active discipline & telemetry.
          </h1>
          <p className="text-body" style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            Accredited computer science curriculums, swiftness speed arenas, real-time code environments, and institutional analytics.
          </p>

          <div className="flex flex-col gap-2.5 mt-2">
            {[
              'Interactive timed quiz arena with live speed bonuses',
              'Real-time student progress & retention telemetry',
              'Comprehensive grading queue & course content studio',
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-caption">
                <CheckCircle2 size={16} color="var(--accent-green)" />
                <span style={{ color: 'var(--text-primary)' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Meta */}
        <div className="text-caption text-[var(--text-muted)] z-10">
          © 2026 EduFlow Systems Inc. Enterprise Grade LMS Architecture.
        </div>
      </div>

      {/* Right Login Form Container */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md flex flex-col gap-6">
          
          <div>
            <h2 className="text-title" style={{ fontSize: '1.5rem', marginBottom: 4 }}>
              Sign in to EduFlow
            </h2>
            <p className="text-subhead">
              Enter your institutional credentials or use 1-click demo access.
            </p>
          </div>

          {error && (
            <div className="p-3.5 rounded-xl border bg-[rgba(239,68,68,0.1)] border-[rgba(239,68,68,0.3)] text-caption text-[#f87171]">
              {error}
            </div>
          )}

          {/* 1-Click Demo Logins Banner */}
          <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] flex flex-col gap-3">
            <div className="text-label" style={{ color: 'var(--text-muted)' }}>Quick Demo Logins</div>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => handleDemoLogin('student')}
                className="btn btn-secondary btn-sm"
                style={{ justifyContent: 'flex-start', padding: '8px 12px' }}
              >
                <User size={15} color="var(--accent-green)" />
                <span style={{ fontSize: '0.8125rem' }}>Student Demo</span>
              </button>
              <button
                type="button"
                onClick={() => handleDemoLogin('admin')}
                className="btn btn-secondary btn-sm"
                style={{ justifyContent: 'flex-start', padding: '8px 12px' }}
              >
                <Shield size={15} color="#d8b4e2" />
                <span style={{ fontSize: '0.8125rem' }}>Admin Demo</span>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="h-px bg-[var(--border)] flex-1" />
            <span className="text-caption text-[var(--text-muted)]">OR PASSWORD LOGIN</span>
            <div className="h-px bg-[var(--border)] flex-1" />
          </div>

          {/* Standard Login Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-label" style={{ color: 'var(--text-secondary)' }}>Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="name@eduflow.com"
                  className="input-field pl-9"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <label className="text-label" style={{ color: 'var(--text-secondary)' }}>Password</label>
                <a href="/forgot-password" className="text-caption hover:underline" style={{ color: 'var(--accent-green)' }}>
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input-field pl-9"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary btn-lg w-full mt-2"
            >
              <span>{loading ? 'Authenticating...' : 'Sign In to Dashboard'}</span>
              <ArrowRight size={16} />
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}
