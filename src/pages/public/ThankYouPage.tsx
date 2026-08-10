import React, { useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Sparkles, ArrowRight, Calendar, Mail, Clock, Home, ShieldCheck } from 'lucide-react';
import anime from '../../lib/anime';
import { triggerConfettiBurst } from '../../utils/animations';
import { SEOHead } from '../../components/common/SEOHead';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { trackPageView, trackCTAClick } from '../../utils/analytics';

export default function ThankYouPage() {
  const [searchParams] = useSearchParams();
  const email = searchParams.get('email') || 'student@eduflow.com';
  const type = searchParams.get('type') || 'trial';

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const checkmarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    trackPageView('/thank-you', 'Thank You & Confirmation | EduFlow LMS');

    // 1. Confetti Burst
    if (canvasRef.current) {
      triggerConfettiBurst(canvasRef.current);
    }

    // 2. Anime.js elastic bounce on checkmark
    if (checkmarkRef.current) {
      anime({
        targets: checkmarkRef.current,
        scale: [0, 1.25, 1],
        rotateZ: [-30, 0],
        duration: 900,
        easing: 'easeOutElastic(1, .5)',
      });
    }

    // 3. Anime.js slide up on card
    if (cardRef.current) {
      anime({
        targets: cardRef.current,
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 700,
        easing: 'easeOutCubic',
        delay: 200,
      });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] relative flex flex-col justify-between overflow-x-hidden">
      {/* Dynamic SEO Meta */}
      <SEOHead
        title="Thank You & Next Steps"
        description="Your EduFlow LMS session and full trial access have been successfully confirmed."
        canonical="https://lms.prashantkumar7906.workers.dev/thank-you"
      />

      {/* Confetti Canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-30"
        style={{ width: '100vw', height: '100vh' }}
      />

      {/* Top Simple Header */}
      <header className="w-full border-b border-[var(--border)] bg-[#050912]/80 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-white text-base">
          <div className="w-8 h-8 rounded-lg bg-[var(--accent-green)] flex items-center justify-center text-white">
            <Sparkles size={16} />
          </div>
          <span>EduFlow LMS</span>
        </Link>
        <Link to="/login" className="btn btn-secondary btn-sm text-xs">
          Sign In to Portal
        </Link>
      </header>

      {/* Main Content Area */}
      <main className="max-w-3xl mx-auto px-4 py-12 flex-1 flex flex-col items-center justify-center relative z-10">
        
        {/* Breadcrumbs (Checklist #5) */}
        <div className="w-full mb-6">
          <Breadcrumbs items={[{ label: 'Confirmation & Next Steps', path: '/thank-you' }]} />
        </div>

        {/* Celebratory Card */}
        <div
          ref={cardRef}
          className="w-full p-8 sm:p-12 rounded-3xl bg-[#0c1525] border border-[var(--border-light)] shadow-2xl text-center relative"
        >
          {/* Animated Bouncing Checkmark */}
          <div
            ref={checkmarkRef}
            className="w-20 h-20 rounded-full bg-[var(--accent-green)]/15 border-2 border-[var(--accent-green)] flex items-center justify-center mx-auto mb-6 shadow-xl shadow-green-900/30"
          >
            <CheckCircle2 size={42} className="text-[var(--accent-green)]" />
          </div>

          <span className="badge badge-green text-xs mb-3 inline-block">
            {type === 'demo' ? 'Interactive Demo Confirmed' : '14-Day Free Access Activated'}
          </span>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
            You're All Set! Welcome to EduFlow.
          </h1>

          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-lg mx-auto mb-8 leading-relaxed">
            We have dispatched your temporary login credentials, curriculum access tokens, and mentor channel links to <strong className="text-white">{email}</strong>.
          </p>

          {/* Details Pill Box */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left p-5 rounded-2xl bg-[#050912] border border-[var(--border)] mb-8">
            <div>
              <div className="text-[11px] text-[var(--text-muted)] flex items-center gap-1 mb-1">
                <Clock size={12} className="text-[var(--accent-green)]" />
                Response SLA
              </div>
              <div className="text-xs font-bold text-white">15-Min Guaranteed</div>
            </div>
            <div>
              <div className="text-[11px] text-[var(--text-muted)] flex items-center gap-1 mb-1">
                <Mail size={12} className="text-[var(--accent-blue)]" />
                Confirmation Sent
              </div>
              <div className="text-xs font-bold text-white truncate">{email}</div>
            </div>
            <div>
              <div className="text-[11px] text-[var(--text-muted)] flex items-center gap-1 mb-1">
                <ShieldCheck size={12} className="text-[var(--accent-purple)]" />
                Security Status
              </div>
              <div className="text-xs font-bold text-[var(--accent-green)]">FERPA / SSL Verified</div>
            </div>
          </div>

          {/* Next Steps RoadMap */}
          <div className="text-left mb-8">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-4">
              What Happens Next:
            </h2>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-xs text-[var(--text-secondary)]">
                <span className="w-5 h-5 rounded-full bg-[var(--accent-green)]/20 text-[var(--accent-green)] font-bold flex items-center justify-center shrink-0">1</span>
                <span><strong className="text-white">Check Your Inbox:</strong> Open your welcome email with the secure 1-click magic access link.</span>
              </div>
              <div className="flex items-start gap-3 text-xs text-[var(--text-secondary)]">
                <span className="w-5 h-5 rounded-full bg-[var(--accent-blue)]/20 text-[var(--accent-blue)] font-bold flex items-center justify-center shrink-0">2</span>
                <span><strong className="text-white">Complete Onboarding Diagnostic:</strong> Calibrate your personal curriculum tracks in under 3 minutes.</span>
              </div>
              <div className="flex items-start gap-3 text-xs text-[var(--text-secondary)]">
                <span className="w-5 h-5 rounded-full bg-[var(--accent-purple)]/20 text-[var(--accent-purple)] font-bold flex items-center justify-center shrink-0">3</span>
                <span><strong className="text-white">Meet Your Mentor:</strong> Post your first question with our guaranteed 15-minute response SLA.</span>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/login"
              onClick={() => trackCTAClick('Thank You Page Jump to Portal', 'thank_you_page')}
              className="btn btn-primary w-full sm:w-auto px-8 py-3.5 text-xs font-bold flex items-center justify-center gap-2"
            >
              <span>Access Student Portal Now</span>
              <ArrowRight size={14} />
            </Link>
            <Link
              to="/login"
              className="btn btn-secondary w-full sm:w-auto px-6 py-3.5 text-xs font-semibold flex items-center justify-center gap-2"
            >
              <Home size={14} />
              <span>Return to Login</span>
            </Link>
          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="w-full border-t border-[var(--border)] py-6 text-center text-xs text-[var(--text-muted)]">
        EduFlow LMS Platform · Questions? Contact <a href="mailto:support@eduflow-lms.com" className="text-[var(--accent-green)] underline">support@eduflow-lms.com</a>
      </footer>
    </div>
  );
}
