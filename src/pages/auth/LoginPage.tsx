import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { GraduationCap, Eye, EyeOff, Loader2 } from 'lucide-react';
import { useAuth } from '../../auth/AuthContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Both fields are required');
      return;
    }
    setLoading(true);
    setError('');
    
    const result = await login(email, password);
    if (result.success) {
      const route = email.toLowerCase().includes('admin') ? '/admin/dashboard' : '/student/dashboard';
      navigate(route);
    } else {
      setError(result.error || 'Invalid email or password');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex w-full">
      {/* Left Panel - Branding */}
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
        
        {/* Decorative Abstract Visual */}
        <div className="relative z-10 flex-1 flex items-center justify-center min-h-[300px]">
          <div className="relative w-full max-w-sm">
            <div className="absolute top-0 -left-4 w-48 h-32 rounded-xl p-4 transform -rotate-6 shadow-2xl backdrop-blur-sm animate-fade-in delay-100" style={{ backgroundColor: 'rgba(17, 29, 46, 0.7)', border: '1px solid var(--border)' }}>
              <div className="text-sm text-secondary mb-2">Total Students</div>
              <div className="text-2xl font-bold" style={{ color: 'var(--accent-green)' }}>1,248</div>
            </div>
            <div className="absolute top-20 right-0 w-48 h-32 rounded-xl p-4 transform rotate-3 shadow-2xl backdrop-blur-sm animate-fade-in delay-200" style={{ backgroundColor: 'rgba(17, 29, 46, 0.7)', border: '1px solid var(--border)' }}>
              <div className="text-sm text-secondary mb-2">Active Courses</div>
              <div className="text-2xl font-bold" style={{ color: 'var(--accent-blue)' }}>24</div>
            </div>
            <div className="absolute bottom-0 left-10 w-48 h-32 rounded-xl p-4 transform -rotate-2 shadow-2xl backdrop-blur-sm animate-fade-in delay-300" style={{ backgroundColor: 'rgba(17, 29, 46, 0.7)', border: '1px solid var(--border)' }}>
              <div className="text-sm text-secondary mb-2">Avg Score</div>
              <div className="text-2xl font-bold" style={{ color: 'var(--accent-purple)' }}>76%</div>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex justify-between items-center text-sm text-secondary">
          <div className="badge badge-grey">v2.0 · Academic Year 2026</div>
        </div>
        
        {/* Background Gradients */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full opacity-20 blur-[100px]" style={{ backgroundColor: 'var(--accent-blue)' }}></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full opacity-20 blur-[100px]" style={{ backgroundColor: 'var(--accent-purple)' }}></div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="w-full lg:w-[55%] flex flex-col justify-center items-center p-8 sm:p-12" style={{ backgroundColor: 'var(--bg-base)' }}>
        <div className="w-full max-w-md animate-fade-in">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 mb-12">
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--accent-blue)' }}>
              <GraduationCap size={20} color="white" />
            </div>
            <span className="text-xl font-bold text-white">EduFlow</span>
          </div>

          <h2 className="text-4xl font-bold mb-2">Welcome back</h2>
          <p className="text-secondary mb-8">Continue your learning journey.</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-1.5 text-secondary">Email or Student ID</label>
              <input
                type="text"
                className="input-field w-full"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-sm font-medium text-secondary">Password</label>
                <Link to="/forgot-password" className="text-sm hover:underline" style={{ color: 'var(--accent-blue)' }}>Forgot password?</Link>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  className="input-field w-full pr-10"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-secondary hover:text-primary transition-colors"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="text-sm text-center p-2 rounded" style={{ color: 'var(--accent-red, #ef4444)', backgroundColor: 'rgba(239, 68, 68, 0.1)' }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary w-full py-2.5 text-base flex justify-center items-center mt-2"
              disabled={loading}
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : 'Sign In'}
            </button>
          </form>

          <div className="mt-12 p-5 rounded-xl text-sm" style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
            <h4 className="font-medium mb-3 text-secondary">Demo Credentials</h4>
            <div className="space-y-2 font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-secondary">Student:</span>
                <span className="text-primary">student@eduflow.com / password</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary">Admin:</span>
                <span className="text-primary">admin@eduflow.com / admin123</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
