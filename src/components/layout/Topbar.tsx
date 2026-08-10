import { useState, useRef, useEffect } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import { Bell, Search, LogOut, User, ChevronDown, X } from 'lucide-react';
import { STUDENT_NOTIFICATIONS, ADMIN_NOTIFICATIONS } from '../../data/mockData';

interface Props {
  pageTitle: string;
  breadcrumb?: { label: string; path?: string }[];
}

export function Topbar({ pageTitle, breadcrumb }: Props) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');
  const profileRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  const notifications = user?.role === 'admin' ? ADMIN_NOTIFICATIONS : STUDENT_NOTIFICATIONS;
  const unreadCount = notifications.filter(n => !n.read).length;

  const initials = user?.name
    ? user.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
    : 'U';

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false);
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const notifRoute = user?.role === 'admin' ? '/admin/notifications' : '/student/notifications';

  return (
    <header
      style={{
        height: 64,
        background: 'var(--bg-surface)',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        paddingInline: 24,
        gap: 16,
        position: 'sticky',
        top: 0,
        zIndex: 10,
        flexShrink: 0,
      }}
    >
      {/* Title / Breadcrumb */}
      <div style={{ flex: 1, minWidth: 0 }}>
        {breadcrumb && breadcrumb.length > 0 ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {breadcrumb.map((b, i) => (
              <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {i < breadcrumb.length - 1 ? (
                  <>
                    <span className="text-body" style={{ color: 'var(--text-muted)', cursor: 'pointer' }} onClick={() => b.path && navigate(b.path)}>{b.label}</span>
                    <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>/</span>
                  </>
                ) : (
                  <span className="text-subhead" style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{b.label}</span>
                )}
              </span>
            ))}
          </div>
        ) : (
          <h1 className="text-heading" style={{ color: 'var(--text-primary)' }}>{pageTitle}</h1>
        )}
      </div>

      {/* Search */}
      <div style={{ position: 'relative' }}>
        {searchOpen ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--bg-elevated)', border: '1px solid var(--border-light)', borderRadius: 10, padding: '6px 12px', width: 240 }}>
            <Search size={15} color="var(--text-muted)" />
            <input
              autoFocus
              value={searchVal}
              onChange={e => setSearchVal(e.target.value)}
              placeholder="Search..."
              style={{ background: 'none', border: 'none', outline: 'none', color: 'var(--text-primary)', fontSize: '0.875rem', flex: 1 }}
            />
            <button onClick={() => { setSearchOpen(false); setSearchVal(''); }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex' }}>
              <X size={14} />
            </button>
          </div>
        ) : (
          <button
            onClick={() => setSearchOpen(true)}
            className="btn btn-ghost btn-sm"
            style={{ padding: '7px', borderRadius: 10 }}
            title="Search"
          >
            <Search size={16} />
          </button>
        )}
      </div>

      {/* Notifications */}
      <div style={{ position: 'relative' }} ref={notifRef}>
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => setNotifOpen(p => !p)}
          style={{ position: 'relative', padding: '7px', borderRadius: 10 }}
          title="Notifications"
        >
          <Bell size={16} />
          {unreadCount > 0 && (
            <span
              style={{
                position: 'absolute',
                top: 4,
                right: 4,
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: 'var(--accent-green)',
                border: '1.5px solid var(--bg-surface)',
              }}
            />
          )}
        </button>

        {notifOpen && (
          <div
            className="dropdown"
            style={{
              position: 'absolute',
              top: 'calc(100% + 8px)',
              right: 0,
              width: 320,
              zIndex: 100,
            }}
          >
            <div style={{ padding: '14px 16px 10px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="text-subhead" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Notifications</span>
              {unreadCount > 0 && <span className="badge badge-green">{unreadCount} new</span>}
            </div>
            <div style={{ maxHeight: 320, overflowY: 'auto' }}>
              {notifications.slice(0, 5).map(n => (
                <div
                  key={n.id}
                  className="dropdown-item"
                  style={{
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    padding: '12px 16px',
                    borderLeft: !n.read ? '3px solid var(--accent-green)' : '3px solid transparent',
                    gap: 3,
                  }}
                >
                  <span className="text-body" style={{ fontWeight: n.read ? 400 : 600, color: 'var(--text-primary)' }}>{n.title}</span>
                  <span className="text-caption" style={{ color: 'var(--text-secondary)', lineHeight: 1.4 }}>{n.body.slice(0, 80)}...</span>
                </div>
              ))}
            </div>
            <div style={{ padding: '10px 16px', borderTop: '1px solid var(--border)' }}>
              <NavLink
                to={notifRoute}
                className="btn btn-ghost btn-sm"
                style={{ width: '100%', justifyContent: 'center', fontSize: '0.8125rem' }}
                onClick={() => setNotifOpen(false)}
              >
                View all notifications
              </NavLink>
            </div>
          </div>
        )}
      </div>

      {/* Profile */}
      <div style={{ position: 'relative' }} ref={profileRef}>
        <button
          onClick={() => setProfileOpen(p => !p)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '5px 8px',
            borderRadius: 10,
            transition: 'background 0.15s',
          }}
          onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-elevated)')}
          onMouseLeave={e => (e.currentTarget.style.background = 'none')}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: 'rgba(57,168,65,0.2)',
              border: '1px solid rgba(57,168,65,0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: '0.75rem',
              color: 'var(--accent-green)',
            }}
          >
            {initials}
          </div>
          <div style={{ textAlign: 'left' }}>
            <div className="text-body" style={{ fontWeight: 500, color: 'var(--text-primary)', lineHeight: 1.2 }}>{user?.name?.split(' ')[0]}</div>
            <div className="text-caption" style={{ color: 'var(--text-muted)', textTransform: 'capitalize' }}>{user?.role}</div>
          </div>
          <ChevronDown size={13} style={{ color: 'var(--text-muted)', transform: profileOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
        </button>

        {profileOpen && (
          <div
            className="dropdown"
            style={{ position: 'absolute', top: 'calc(100% + 8px)', right: 0, width: 200, zIndex: 100 }}
          >
            <NavLink
              to={`/${user?.role}/profile`}
              className="dropdown-item"
              onClick={() => setProfileOpen(false)}
            >
              <User size={14} /> View Profile
            </NavLink>
            <div style={{ height: 1, background: 'var(--border)', margin: '4px 0' }} />
            <div
              className="dropdown-item"
              onClick={handleLogout}
              style={{ color: '#f87171', cursor: 'pointer' }}
            >
              <LogOut size={14} /> Sign Out
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
