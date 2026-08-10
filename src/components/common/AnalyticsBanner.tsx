import { useState, useEffect } from 'react';
import { Activity, CheckCircle2, ChevronUp, ChevronDown, Radio } from 'lucide-react';
import { subscribeToAnalytics, getRecentEvents, type AnalyticsEvent } from '../../utils/analytics';

export function AnalyticsBanner() {
  const [events, setEvents] = useState<AnalyticsEvent[]>([]);
  const [expanded, setExpanded] = useState(false);
  const [lastEvent, setLastEvent] = useState<AnalyticsEvent | null>(null);

  useEffect(() => {
    setEvents(getRecentEvents());
    const unsubscribe = subscribeToAnalytics((newEvent) => {
      setLastEvent(newEvent);
      setEvents(getRecentEvents());
    });
    return unsubscribe;
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 16,
        right: 16,
        zIndex: 999,
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {!expanded ? (
        <button
          onClick={() => setExpanded(true)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '8px 14px',
            borderRadius: 999,
            background: 'rgba(12, 21, 37, 0.92)',
            border: '1px solid rgba(57, 168, 65, 0.3)',
            color: 'var(--text-primary)',
            fontSize: '0.75rem',
            fontWeight: 600,
            cursor: 'pointer',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4)',
            backdropFilter: 'blur(10px)',
            transition: 'all 0.2s ease',
          }}
          className="hover:scale-105"
        >
          <span style={{ position: 'relative', display: 'flex', height: 8, width: 8 }}>
            <span
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '50%',
                background: '#39a841',
                opacity: 0.75,
                animation: 'ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite',
              }}
            />
            <span
              style={{
                position: 'relative',
                display: 'inline-flex',
                borderRadius: '50%',
                height: 8,
                width: 8,
                background: '#39a841',
              }}
            />
          </span>
          <span>GA4 Live Telemetry</span>
          {lastEvent && (
            <span style={{ color: 'var(--accent-green)', fontWeight: 500, maxWidth: 120, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              · {lastEvent.eventName}
            </span>
          )}
          <ChevronUp size={14} color="var(--text-secondary)" />
        </button>
      ) : (
        <div
          style={{
            width: 340,
            maxHeight: 380,
            background: '#0c1525',
            border: '1px solid var(--border-light)',
            borderRadius: 16,
            padding: 16,
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.6)',
            backdropFilter: 'blur(16px)',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 6,
                  background: 'rgba(57, 168, 65, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Activity size={14} color="var(--accent-green)" />
              </div>
              <div>
                <div style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  Google Analytics 4 Live
                </div>
                <div style={{ fontSize: '0.6875rem', color: 'var(--text-secondary)' }}>
                  Stream Active · ID: G-EDUFLOW2026
                </div>
              </div>
            </div>
            <button
              onClick={() => setExpanded(false)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                padding: 4,
              }}
            >
              <ChevronDown size={16} />
            </button>
          </div>

          {/* Status pill */}
          <div
            style={{
              padding: '6px 10px',
              borderRadius: 8,
              background: 'rgba(57, 168, 65, 0.1)',
              border: '1px solid rgba(57, 168, 65, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.6875rem',
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--accent-green)', fontWeight: 600 }}>
              <Radio size={12} className="animate-pulse" /> Real-Time Telemetry
            </span>
            <span style={{ color: 'var(--text-muted)' }}>{events.length} events logged</span>
          </div>

          {/* Event Stream */}
          <div
            style={{
              flex: 1,
              overflowY: 'auto',
              maxHeight: 220,
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
              paddingRight: 4,
            }}
          >
            {events.length === 0 ? (
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center', padding: '24px 0' }}>
                Interact with the page to trigger GA4 events...
              </div>
            ) : (
              events.map((evt) => (
                <div
                  key={evt.id}
                  style={{
                    background: 'var(--bg-elevated)',
                    borderRadius: 8,
                    padding: '6px 10px',
                    border: '1px solid var(--border)',
                    fontSize: '0.6875rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{evt.eventName}</span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.625rem' }}>{evt.timestamp}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 6, color: 'var(--text-secondary)' }}>
                    <span>[{evt.category}]</span>
                    {evt.label && <span style={{ color: 'var(--accent-blue)' }}>{evt.label}</span>}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
