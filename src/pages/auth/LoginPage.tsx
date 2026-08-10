import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  GraduationCap,
  Eye,
  EyeOff,
  Loader2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Clock,
  UserCheck,
  Check,
  Lock,
  Layers,
  Terminal
} from 'lucide-react';
import { useAuth } from '../../auth/AuthContext';
import { SEOHead } from '../../components/common/SEOHead';
import { animateFloatingPhysics, animateCounter } from '../../utils/animations';
import { trackCTAClick, trackPageView } from '../../utils/analytics';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const card3Ref = useRef<HTMLDivElement>(null);
  const statStudentsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    trackPageView('/login', 'Sign In · EduFlow LMS');

    // Subtle, soothing floating physics on preview badges
    if (card1Ref.current) animateFloatingPhysics(card1Ref.current, { distance: 6, duration: 4200, rotateDeg: 1 });
    if (card2Ref.current) animateFloatingPhysics(card2Ref.current, { distance: 8, duration: 4800, rotateDeg: 1.5, delay: 300 });
    if (card3Ref.current) animateFloatingPhysics(card3Ref.current, { distance: 6, duration: 5200, rotateDeg: 1, delay: 600 });

    if (statStudentsRef.current) {
      animateCounter(statStudentsRef.current, 0, 12480, 2000, '', '+');
    }
  }, []);

  const handleSubmit = async (e?: React.FormEvent, customEmail?: string, customPassword?: string) => {
    if (e) e.preventDefault();
    const finalEmail = customEmail || email;
    const finalPass = customPassword || password;

    if (!finalEmail || !finalPass) {
      setError('Please enter your email and password.');
      return;
    }
    setLoading(true);
    setError('');

    const result = await login(finalEmail, finalPass);
    if (result.success) {
      const route = finalEmail.toLowerCase().includes('admin') ? '/admin/dashboard' : '/student/dashboard';
      navigate(route);
    } else {
      setError(result.error || 'Invalid email or password');
      setLoading(false);
    }
  };

  const handleQuickLogin = (role: 'student' | 'admin') => {
    trackCTAClick(`Quick Login Demo: ${role}`, 'login_page');
    if (role === 'student') {
      setEmail('student@eduflow.com');
      setPassword('password');
      handleSubmit(undefined, 'student@eduflow.com', 'password');
    } else {
      setEmail('admin@eduflow.com');
      setPassword('admin123');
      handleSubmit(undefined, 'admin@eduflow.com', 'admin123');
    }
  };

  return (
    <div className="min-h-screen flex w-full bg-[#050912] text-[#f0f4fa] selection:bg-[#39a841] selection:text-black">
      <SEOHead
        title="Sign In to Portal"
        description="Access the EduFlow LMS portal for students and administrators."
        canonical="https://lms.prashantkumar7906.workers.dev/login"
      />

      {/* Left Panel - Soothing Editorial & Visual Hub */}
      <div className="hidden lg:flex w-[48%] flex-col justify-between p-14 relative overflow-hidden bg-[#080d17] border-r border-[#1e2d42]">
        
        {/* Top Branding */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#39a841] to-[#3b82f6] flex items-center justify-center shadow-lg shadow-green-950/40">
              <GraduationCap size={22} className="text-white" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-white block">EduFlow LMS</span>
              <span className="text-[11px] font-mono text-[#8a9abe] tracking-wider uppercase font-semibold">Learning Operating System</span>
            </div>
          </div>

          <h1 className="text-3xl lg:text-4xl font-extrabold text-white mb-4 leading-tight">
            Precision engineering for modern education.
          </h1>
          <p className="text-sm text-[#8a9abe] max-w-md leading-relaxed">
            Real-time automated code assessment, verifiable SHA-256 certificates, and an audited 15-minute mentor response guarantee.
          </p>
        </div>

        {/* Floating Interactive Metric Cards (Anime.js Powered) */}
        <div className="relative z-10 flex-1 flex items-center justify-center min-h-[320px]">
          <div className="relative w-full max-w-sm h-64">
            
            {/* Card 1 */}
            <div
              ref={card1Ref}
              className="absolute top-0 -left-2 w-52 p-4 rounded-2xl bg-[#0c1525]/90 border border-[#1e2d42] shadow-2xl backdrop-blur-md"
            >
              <div className="flex items-center justify-between text-xs text-[#8a9abe] mb-2 font-mono">
                <span>ENROLLMENTS</span>
                <span className="w-2 h-2 rounded-full bg-[#39a841]" />
              </div>
              <div ref={statStudentsRef} className="text-2xl font-extrabold text-white font-mono">
                12,480+
              </div>
              <div className="text-[10px] text-[#39a841] font-semibold mt-1">✓ Active this semester</div>
            </div>

            {/* Card 2 */}
            <div
              ref={card2Ref}
              className="absolute top-16 right-0 w-52 p-4 rounded-2xl bg-[#0c1525]/90 border border-[#1e2d42] shadow-2xl backdrop-blur-md"
            >
              <div className="flex items-center justify-between text-xs text-[#8a9abe] mb-2 font-mono">
                <span>MENTOR SLA</span>
                <Clock size={12} className="text-[#3b82f6]" />
              </div>
              <div className="text-2xl font-extrabold text-[#3b82f6] font-mono">
                4.8 Mins
              </div>
              <div className="text-[10px] text-[#8a9abe] font-mono mt-1">99.8% on-time dispatch</div>
            </div>

            {/* Card 3 */}
            <div
              ref={card3Ref}
              className="absolute bottom-2 left-10 w-56 p-4 rounded-2xl bg-[#0c1525]/90 border border-[#1e2d42] shadow-2xl backdrop-blur-md"
            >
              <div className="flex items-center justify-between text-xs text-[#8a9abe] mb-2 font-mono">
                <span>COMPLETION RATE</span>
                <Sparkles size={12} className="text-[#7b61ff]" />
              </div>
              <div className="text-2xl font-extrabold text-[#7b61ff] font-mono">
                94.8%
              </div>
              <div className="text-[10px] text-[#8a9abe] font-mono mt-1">Top tier academic retention</div>
            </div>

          </div>
        </div>

        {/* Bottom Tag */}
        <div className="relative z-10 flex items-center justify-between text-xs text-[#506280] font-mono pt-4 border-t border-[#1e2d42]">
          <span>FERPA & SOC 2 TYPE II COMPLIANT</span>
          <span>v2.6 ACADEMIC</span>
        </div>

        {/* Ambient Subtle Gradients */}
        <div className="absolute top-[-15%] left-[-15%] w-[60%] h-[60%] rounded-full bg-[#39a841]/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-15%] right-[-15%] w-[60%] h-[60%] rounded-full bg-[#3b82f6]/5 blur-[120px] pointer-events-none" />
      </div>

      {/* Right Panel - Sleek Authentication Form */}
      <div className="w-full lg:w-[52%] flex flex-col justify-center items-center p-8 sm:p-14 relative">
        <div className="w-full max-w-md animate-fadeIn">
          
          {/* Mobile Header */}
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-[#39a841] flex items-center justify-center text-black">
              <GraduationCap size={22} />
            </div>
            <span className="text-xl font-bold text-white">EduFlow LMS</span>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-extrabold text-white tracking-tight mb-2">Welcome back</h2>
            <p className="text-sm text-[#8a9abe]">Enter your credentials or use 1-click demo access below.</p>
          </div>

          {/* 1-Click Instant Demo Login Switcher */}
          <div className="p-4 rounded-2xl bg-[#080d17] border border-[#1e2d42] mb-6">
            <div className="text-xs font-mono text-[#8a9abe] uppercase mb-2.5 flex items-center justify-between">
              <span>⚡ ONE-CLICK DEMO ACCESS</span>
              <span className="text-[10px] text-[#39a841] font-bold">READY</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => handleQuickLogin('student')}
                disabled={loading}
                className="p-3 rounded-xl bg-[#0c1525] hover:bg-[#162238] border border-[#1e2d42] hover:border-[#39a841] text-left transition-all group"
              >
                <div className="text-xs font-bold text-white group-hover:text-[#39a841] flex items-center justify-between">
                  <span>Student Demo</span>
                  <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="text-[10px] text-[#506280] font-mono mt-0.5">student@eduflow.com</div>
              </button>

              <button
                type="button"
                onClick={() => handleQuickLogin('admin')}
                disabled={loading}
                className="p-3 rounded-xl bg-[#0c1525] hover:bg-[#162238] border border-[#1e2d42] hover:border-[#3b82f6] text-left transition-all group"
              >
                <div className="text-xs font-bold text-white group-hover:text-[#3b82f6] flex items-center justify-between">
                  <span>Admin Demo</span>
                  <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="text-[10px] text-[#506280] font-mono mt-0.5">admin@eduflow.com</div>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3 my-6 text-xs text-[#506280]">
            <span className="flex-1 h-[1px] bg-[#1e2d42]" />
            <span className="font-mono">OR SIGN IN MANUALLY</span>
            <span className="flex-1 h-[1px] bg-[#1e2d42]" />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium mb-1.5 text-[#8a9abe]">Email or Student ID</label>
              <input
                type="text"
                className="input-field w-full text-sm"
                placeholder="name@university.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-medium text-[#8a9abe]">Password</label>
                <Link to="/forgot-password" className="text-xs text-[#3b82f6] hover:underline font-medium">Forgot password?</Link>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  className="input-field w-full pr-10 text-sm"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8a9abe] hover:text-white transition-colors"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="text-xs text-center p-2.5 rounded-lg text-red-400 bg-red-950/30 border border-red-800/40 animate-fadeIn">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary w-full py-3 text-sm font-bold flex justify-center items-center gap-2 mt-3"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={16} />
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <span>Sign In to Dashboard</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* Footer links */}
          <div className="mt-10 pt-6 border-t border-[#1e2d42] flex items-center justify-between text-xs text-[#506280]">
            <Link to="/privacy-policy" className="hover:text-[#8a9abe] transition-colors">Privacy & Security</Link>
            <span>·</span>
            <span>AES-256 Encrypted Session</span>
            <span>·</span>
            <span className="text-[#39a841]">SLA Active</span>
          </div>

        </div>
      </div>
    </div>
  );
}
