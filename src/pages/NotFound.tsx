import { Link } from 'react-router-dom';
import { GraduationCap, Home } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--bg-base)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
      }}
    >
      <div className="animate-fade-in" style={{ textAlign: 'center', maxWidth: 480 }}>
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: 20,
            background: 'rgba(57,168,65,0.12)',
            border: '1px solid rgba(57,168,65,0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 24px',
          }}
        >
          <GraduationCap size={32} color="var(--accent-green)" />
        </div>
        <div style={{ fontSize: '4rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>404</div>
        <div className="text-heading" style={{ color: 'var(--text-primary)', marginTop: 16, marginBottom: 8 }}>Page Not Found</div>
        <p className="text-body" style={{ color: 'var(--text-secondary)', marginBottom: 32 }}>
          The page you're looking for doesn't exist or you don't have access to it.
        </p>
        <Link to="/" className="btn btn-primary">
          <Home size={16} /> Go Home
        </Link>
      </div>
    </div>
  );
}
