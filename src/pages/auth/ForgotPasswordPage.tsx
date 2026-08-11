import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, ArrowLeft, Mail, CheckCircle2 } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-base)] flex items-center justify-center p-6 animate-fade-in">
      <div className="card p-8 w-full max-w-md flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              background: 'var(--accent-green)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <GraduationCap size={20} color="#fff" />
          </div>
          <span className="text-title" style={{ fontSize: '1.125rem' }}>EduFlow Reset</span>
        </div>

        {!sent ? (
          <>
            <div>
              <h1 className="text-heading" style={{ fontSize: '1.25rem', marginBottom: 4 }}>
                Reset Your Password
              </h1>
              <p className="text-caption">
                Enter your registered institutional email and we will dispatch a secure recovery token.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-label" style={{ color: 'var(--text-secondary)' }}>Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="student@eduflow.com"
                    className="input-field pl-9"
                    required
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary w-full">
                Send Recovery Instructions
              </button>
            </form>
          </>
        ) : (
          <div className="p-6 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] text-center flex flex-col items-center gap-3">
            <CheckCircle2 size={36} color="var(--accent-green)" />
            <h2 className="text-heading">Recovery Email Sent</h2>
            <p className="text-caption">
              Check your inbox for <strong>{email}</strong>. Follow the instructions to reset your account password.
            </p>
          </div>
        )}

        <button
          onClick={() => navigate('/login')}
          className="btn btn-ghost btn-sm flex items-center justify-center gap-2"
        >
          <ArrowLeft size={14} /> Back to Sign In
        </button>
      </div>
    </div>
  );
}
