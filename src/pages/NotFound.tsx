import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Compass, Home, Search, ArrowLeft, GraduationCap, Sparkles, BookOpen, HelpCircle, ShieldAlert } from 'lucide-react';
import anime from '../lib/anime';
import { animate404Scene } from '../utils/animations';
import { SEOHead } from '../components/common/SEOHead';
import { trackPageView, trackCTAClick } from '../utils/analytics';

export function NotFoundPage() {
  const navigate = useNavigate();
  const [searchVal, setSearchVal] = useState('');
  
  const orbRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGSVGElement>(null);
  const starsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    trackPageView('/404', '404 - Page Not Found | EduFlow LMS');
    animate404Scene(orbRef.current, ringRef.current as any, starsRef.current);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) {
      trackCTAClick(`404 Search: ${searchVal}`, '404_page');
      navigate('/login');
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] flex flex-col justify-between relative overflow-hidden">
      {/* Dynamic SEO Meta */}
      <SEOHead
        title="404 — Page Not Found"
        description="The requested page could not be located in the EduFlow LMS catalog."
      />

      {/* Twinkling Cosmic Stars Container */}
      <div ref={starsRef} className="absolute inset-0 pointer-events-none z-0">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="star-dot absolute rounded-full bg-white"
            style={{
              top: `${Math.random() * 95}%`,
              left: `${Math.random() * 95}%`,
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              opacity: Math.random() * 0.7 + 0.2,
            }}
          />
        ))}
      </div>

      {/* Top Header */}
      <header className="p-6 relative z-10 flex items-center justify-between border-b border-[var(--border)]">
        <Link to="/" className="flex items-center gap-2.5 font-bold text-white text-base">
          <div className="w-8 h-8 rounded-lg bg-[var(--accent-green)] flex items-center justify-center">
            <GraduationCap size={18} className="text-white" />
          </div>
          <span>EduFlow LMS</span>
        </Link>
        <Link to="/login" className="btn btn-secondary btn-sm text-xs">
          Sign In
        </Link>
      </header>

      {/* Main 404 Hero */}
      <main className="max-w-2xl mx-auto px-4 py-12 text-center relative z-10 flex-1 flex flex-col items-center justify-center">
        
        {/* Animated Cosmic 404 Illustration with Orbiting Rings */}
        <div className="relative w-48 h-48 mx-auto mb-6 flex items-center justify-center">
          
          {/* SVG Orbit Ring (Anime.js rotating) */}
          <svg
            ref={ringRef}
            className="absolute inset-0 w-full h-full text-[var(--accent-green)]"
            viewBox="0 0 200 200"
          >
            <ellipse
              cx="100"
              cy="100"
              rx="90"
              ry="35"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="6 8"
              opacity="0.6"
              transform="rotate(-25 100 100)"
            />
          </svg>

          {/* Floating Orb / Satellite (Anime.js floating) */}
          <div
            ref={orbRef}
            className="relative w-28 h-28 rounded-3xl bg-gradient-to-tr from-[#0c1525] via-[#162238] to-[#111d2e] border-2 border-[var(--accent-green)]/40 shadow-2xl flex flex-col items-center justify-center shadow-green-900/40"
          >
            <ShieldAlert size={36} className="text-[var(--accent-green)] mb-1" />
            <span className="text-xl font-extrabold text-white font-mono leading-none">404</span>
          </div>
        </div>

        <span className="badge badge-grey text-xs mb-3 inline-block">
          Error 404 · Coordinates Lost
        </span>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
          We Can't Find That Learning Module
        </h1>

        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md mx-auto mb-8 leading-relaxed">
          The page you are looking for might have been moved, renamed, or requires active student authorization.
        </p>

        {/* Quick Search Fallback */}
        <form onSubmit={handleSearchSubmit} className="w-full max-w-md mb-8 flex gap-2">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              placeholder="Search courses, lessons, or topics..."
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              className="input-field w-full pl-10 text-xs py-3"
            />
          </div>
          <button type="submit" className="btn btn-primary btn-sm px-4 text-xs font-semibold">
            Search
          </button>
        </form>

        {/* Quick Recovery Navigation Links */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-lg mb-8">
          <Link
            to="/login"
            className="p-3 rounded-xl bg-[#0c1525] border border-[var(--border)] hover:border-[var(--accent-green)] text-xs text-left transition-colors group"
          >
            <Home size={16} className="text-[var(--accent-green)] mb-1.5 group-hover:scale-110 transition-transform" />
            <div className="font-bold text-white">Login Portal</div>
            <div className="text-[10px] text-[var(--text-muted)]">Sign in</div>
          </Link>

          <Link
            to="/student/courses"
            className="p-3 rounded-xl bg-[#0c1525] border border-[var(--border)] hover:border-[var(--accent-blue)] text-xs text-left transition-colors group"
          >
            <BookOpen size={16} className="text-[var(--accent-blue)] mb-1.5 group-hover:scale-110 transition-transform" />
            <div className="font-bold text-white">My Courses</div>
            <div className="text-[10px] text-[var(--text-muted)]">Student portal</div>
          </Link>

          <Link
            to="/student/dashboard"
            className="p-3 rounded-xl bg-[#0c1525] border border-[var(--border)] hover:border-[var(--accent-purple)] text-xs text-left transition-colors group"
          >
            <Sparkles size={16} className="text-[var(--accent-purple)] mb-1.5 group-hover:scale-110 transition-transform" />
            <div className="font-bold text-white">Dashboard</div>
            <div className="text-[10px] text-[var(--text-muted)]">Progress & stats</div>
          </Link>

          <Link
            to="/privacy-policy"
            className="p-3 rounded-xl bg-[#0c1525] border border-[var(--border)] hover:border-[var(--accent-orange)] text-xs text-left transition-colors group"
          >
            <HelpCircle size={16} className="text-[var(--accent-orange)] mb-1.5 group-hover:scale-110 transition-transform" />
            <div className="font-bold text-white">Help & Terms</div>
            <div className="text-[10px] text-[var(--text-muted)]">Privacy & SLA</div>
          </Link>
        </div>

        {/* Return Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="btn btn-secondary btn-sm flex items-center gap-2 text-xs"
          >
            <ArrowLeft size={14} />
            <span>Go Back</span>
          </button>
          <Link to="/login" className="btn btn-primary btn-sm flex items-center gap-2 text-xs font-bold">
            <Home size={14} />
            <span>Go to Login Portal</span>
          </Link>
        </div>

      </main>

      {/* Footer */}
      <footer className="p-6 text-center text-xs text-[var(--text-muted)] border-t border-[var(--border)]">
        EduFlow LMS Platform · System Diagnostic SLA: Operational
      </footer>
    </div>
  );
}
