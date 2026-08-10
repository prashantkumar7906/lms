import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { GraduationCap, ArrowLeft, CheckCircle } from 'lucide-react';
import { SEOHead } from '../../components/common/SEOHead';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen flex w-full">
      <SEOHead
        title="Reset Password & Account Recovery"
        description="Reset your EduFlow LMS password securely via email authentication."
      />
      {/* Left Panel - Branding (Same as Login) */}
      <div className="hidden lg:flex w-[45%] flex-col justify-between p-12 relative overflow-hidden" style={{ backgroundColor: 'var(--bg-surface)' }}>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--accent-blue)' }}>
              <GraduationCap size={24} color="white" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-white">EduFlow LMS</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-4 leading-tight">Your complete learning ecosystem</h1>
          <p className="text-lg text-secondary max-w-md">Access premium courses, track your progress, and engage with interactive assessments.</p>
        </div>
        
        {/* Background Gradients */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full opacity-20 blur-[100px]" style={{ backgroundColor: 'var(--accent-blue)' }}></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full opacity-20 blur-[100px]" style={{ backgroundColor: 'var(--accent-purple)' }}></div>
      </div>

      {/* Right Panel - Form */}
      <div className="w-full lg:w-[55%] flex flex-col justify-center items-center p-8 sm:p-12" style={{ backgroundColor: 'var(--bg-base)' }}>
        <div className="w-full max-w-md animate-fade-in">
          <Link to="/login" className="inline-flex items-center gap-2 text-sm text-secondary hover:text-primary mb-8 transition-colors">
            <ArrowLeft size={16} /> Back to login
          </Link>

          {!submitted ? (
            <>
              <h2 className="text-4xl font-bold mb-2">Reset Password</h2>
              <p className="text-secondary mb-8">Enter your email and we'll send you a link to reset your password.</p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium mb-1.5 text-secondary">Email Address</label>
                  <input
                    type="email"
                    required
                    className="input-field w-full"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <button type="submit" className="btn btn-primary w-full py-2.5 mt-2">
                  Send Reset Link
                </button>
              </form>
            </>
          ) : (
            <div className="text-center space-y-6 animate-fade-in">
              <div className="mx-auto w-16 h-16 rounded-full flex items-center justify-center bg-[var(--bg-elevated)]">
                <CheckCircle size={32} style={{ color: 'var(--accent-green)' }} />
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-2">Check your email</h2>
                <p className="text-secondary">We've sent a password reset link to <br/><span className="text-primary font-medium">{email}</span></p>
              </div>
              <button onClick={() => navigate('/login')} className="btn btn-primary w-full py-2.5">
                Return to Login
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
