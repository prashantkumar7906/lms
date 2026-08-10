import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Sparkles, X } from 'lucide-react';
import { trackCTAClick } from '../../utils/analytics';

interface Props {
  onOpenDemoModal?: () => void;
}

export const StickyMobileCTA: React.FC<Props> = ({ onOpenDemoModal }) => {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky CTA once scrolled past 250px on mobile
      if (window.innerWidth < 768 && window.scrollY > 250 && !dismissed) {
        setVisible(true);
      } else if (window.scrollY <= 250) {
        setVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [dismissed]);

  if (!visible || dismissed) return null;

  return (
    <aside
      aria-label="Quick Actions"
      className="md:hidden"
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        padding: '12px 16px',
        background: 'rgba(5, 9, 18, 0.95)',
        backdropFilter: 'blur(16px)',
        borderTop: '1px solid rgba(57, 168, 65, 0.3)',
        boxShadow: '0 -8px 24px rgba(0, 0, 0, 0.6)',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#39a841' }} />
          <span style={{ fontSize: '0.6875rem', color: '#39a841', fontWeight: 700 }}>
            14-Day Full Access Trial
          </span>
        </div>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          No credit card required
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        {onOpenDemoModal ? (
          <button
            onClick={() => {
              trackCTAClick('Sticky Mobile Book Demo', 'mobile_sticky');
              onOpenDemoModal();
            }}
            className="btn btn-secondary btn-sm"
            style={{
              padding: '8px 12px',
              fontSize: '0.75rem',
              fontWeight: 600,
              borderRadius: 8,
              display: 'flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            <Calendar size={13} />
            Demo
          </button>
        ) : (
          <Link
            to="/login"
            className="btn btn-secondary btn-sm"
            style={{
              padding: '8px 12px',
              fontSize: '0.75rem',
              fontWeight: 600,
              borderRadius: 8,
            }}
          >
            Login
          </Link>
        )}

        <Link
          to="/login"
          onClick={() => trackCTAClick('Sticky Mobile Get Started', 'mobile_sticky')}
          className="btn btn-primary btn-sm"
          style={{
            padding: '8px 14px',
            fontSize: '0.75rem',
            fontWeight: 700,
            borderRadius: 8,
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            background: 'var(--accent-green)',
            color: '#ffffff',
            boxShadow: '0 4px 12px rgba(57, 168, 65, 0.4)',
          }}
        >
          <Sparkles size={13} />
          Start Free
          <ArrowRight size={13} />
        </Link>

        <button
          onClick={() => setDismissed(true)}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--text-muted)',
            padding: 4,
            cursor: 'pointer',
          }}
          aria-label="Dismiss sticky bar"
        >
          <X size={16} />
        </button>
      </div>
    </aside>
  );
};
