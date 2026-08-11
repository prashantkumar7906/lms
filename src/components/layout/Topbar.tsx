import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Bell, Search, LogOut, User, ChevronDown, X, Sun, Moon, Check, Shield } from 'lucide-react';
import { STUDENT_NOTIFICATIONS, ADMIN_NOTIFICATIONS } from '../../data/mockData';

interface Props {
  pageTitle: string;
  breadcrumb?: { label: string; path?: string }[];
}

export function Topbar({ pageTitle, breadcrumb }: Props) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme, isDark } = useTheme();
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
        transition: 'background-color var(--transition-base), border-color var(--transition-base)',
      }}
    >
      {/* Title / Breadcrumb Navigation */}
      <div style={{ flex: 1, minWidth: 0 }}>
        {breadcrumb && breadcrumb.length > 0 ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'nowrap', overflow: 'hidden' }}>
            {breadcrumb.map((b, i) => (
              <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, whiteSpace: 'nowrap' }}>
                {i < breadcrumb.length - 1 ? (
                  <>
                    <span
                      className="text-body"
                      style={{
                        color: 'var(--text-muted)',
                        cursor: b.path ? 'pointer' : 'default',
                        fontSize: '0.8125rem',
                        transition: 'color 0.15s ease',
                      }}
                      onClick={() => b.path && navigate(b.path)}
                      onMouseEnter={e => {
                        if (b.path) (e.target as HTMLElement).style.color = 'var(--text-primary)';
                      }}
                      onMouseLeave={e => {
                        if (b.path) (e.target as HTMLElement).style.color = 'var(--text-muted)';
                      }}
                    >
                      {b.label}
                    </span>
                    <span style={{ color: 'var(--border-light)', fontSize: 11 }}>/</span>
                  </>
                ) : (
                  <span
                    className="text-subhead"
                    style={{
                      color: 'var(--text-primary)',
                      fontWeight: 600,
                      fontSize: '0.875rem',
                    }}
                  >
                    {b.label}
                  </span>
                )}
              </span>
            ))}
          </div>
        ) : (
          <h1 className="text-heading" style={{ color: 'var(--text-primary)', fontSize: '1rem' }}>
            {pageTitle}
          </h1>
        )}
      </div>

      {/* Action Controls (Theme Toggle, Search, Notifications, Profile) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        
        {/* Global Dark / Light Mode Switcher (Wave Reveal Origin) */}
        <button
          onClick={(e) => toggleTheme(e)}
          className="btn btn-ghost btn-sm"
          style={{
            padding: '8px',
            borderRadius: 8,
            color: 'var(--text-secondary)',
            transition: 'transform 0.15s ease, background-color var(--transition-fast)',
          }}
          title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          aria-label="Toggle Theme"
        >
          {isDark ? (
            <Sun size={17} color="var(--accent-orange)" className="transition-transform duration-300 hover:rotate-45" />
          ) : (
            <Moon size={17} color="var(--accent-purple)" className="transition-transform duration-300 hover:-rotate-12" />
          )}
        </button>

        {/* Search */}
        <div style={{ position: 'relative' }}>
          {searchOpen ? (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-light)',
                borderRadius: 10,
                padding: '6px 12px',
                width: 260,
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <Search size={14} color="var(--text-muted)" />
              <input
                autoFocus
                value={searchVal}
                onChange={e => setSearchVal(e.target.value)}
                placeholder="Search courses, lessons..."
                style={{
                  background: 'none',
                  border: 'none',
                  outline: 'none',
                  color: 'var(--text-primary)',
                  fontSize: '0.8125rem',
                  flex: 1,
                  fontFamily: 'inherit',
                }}
              />
              <button
                onClick={() => {
                  setSearchOpen(false);
                  setSearchVal('');
                }}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex' }}
              >
                <X size={14} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setSearchOpen(true)}
              className="btn btn-ghost btn-sm"
              style={{ padding: '8px', borderRadius: 8 }}
              title="Search"
            >
              <Search size={16} />
            </button>
          )}
        </div>

        {/* Notifications Popover */}
        <div style={{ position: 'relative' }} ref={notifRef}>
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => setNotifOpen(p => !p)}
            style={{
              position: 'relative',
              padding: '8px',
              borderRadius: 8,
              background: notifOpen ? 'var(--bg-elevated)' : 'transparent',
            }}
            title="Notifications"
          >
            <Bell size={16} />
            {unreadCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: 5,
                  right: 5,
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  background: 'var(--accent-green)',
                  boxShadow: '0 0 6px var(--accent-green)',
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
              <div
                style={{
                  padding: '12px 16px',
                  borderBottom: '1px solid var(--border)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span className="text-subhead" style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.875rem' }}>
                  Notifications
                </span>
                {unreadCount > 0 && (
                  <span className="badge badge-green" style={{ fontSize: '0.625rem' }}>
                    {unreadCount} new
                  </span>
                )}
              </div>
              <div style={{ maxHeight: 280, overflowY: 'auto' }}>
                {notifications.slice(0, 4).map(n => (
                  <div
                    key={n.id}
                    className="dropdown-item"
                    style={{
                      flexDirection: 'column',
                      alignItems: 'flex-start',
                      padding: '10px 16px',
                      borderLeft: !n.read ? '3px solid var(--accent-green)' : '3px solid transparent',
                      gap: 2,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                      <span style={{ fontWeight: n.read ? 500 : 600, color: 'var(--text-primary)', fontSize: '0.8125rem' }}>
                        {n.title}
                      </span>
                      <span style={{ fontSize: '0.6875rem', color: 'var(--text-muted)' }}>
                        {n.date ? new Date(n.date).toLocaleDateString() : ''}
                      </span>
                    </div>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', lineHeight: 1.4 }}>
                      {n.body.slice(0, 75)}...
                    </span>
                  </div>
                ))}
              </div>
              <div style={{ padding: '8px 12px', borderTop: '1px solid var(--border)' }}>
                <NavLink
                  to={notifRoute}
                  className="btn btn-ghost btn-sm"
                  style={{ width: '100%', justifyContent: 'center', fontSize: '0.75rem' }}
                  onClick={() => setNotifOpen(false)}
                >
                  View All Notifications
                </NavLink>
              </div>
            </div>
          )}
        </div>

        {/* User Profile Header Dropdown */}
        <div style={{ position: 'relative' }} ref={profileRef}>
          <button
            onClick={() => setProfileOpen(p => !p)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              background: profileOpen ? 'var(--bg-elevated)' : 'none',
              border: '1px solid',
              borderColor: profileOpen ? 'var(--border-light)' : 'transparent',
              cursor: 'pointer',
              padding: '4px 8px',
              borderRadius: 10,
              transition: 'background 0.15s ease, border-color 0.15s ease',
            }}
            onMouseEnter={e => {
              if (!profileOpen) (e.currentTarget as HTMLElement).style.background = 'var(--bg-elevated)';
            }}
            onMouseLeave={e => {
              if (!profileOpen) (e.currentTarget as HTMLElement).style.background = 'none';
            }}
          >
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: '50%',
                background: 'rgba(57,168,65,0.15)',
                border: '1px solid rgba(57,168,65,0.3)',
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
            <div style={{ textAlign: 'left', display: 'none', md: 'block' } as any}>
              <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.8125rem', lineHeight: 1.2 }}>
                {user?.name?.split(' ')[0]}
              </div>
            </div>
            <ChevronDown
              size={13}
              style={{
                color: 'var(--text-muted)',
                transform: profileOpen ? 'rotate(180deg)' : 'none',
                transition: 'transform 0.2s ease',
              }}
            />
          </button>

          {profileOpen && (
            <div
              className="dropdown"
              style={{ position: 'absolute', top: 'calc(100% + 8px)', right: 0, width: 190, zIndex: 100 }}
            >
              <div style={{ padding: '10px 14px', borderBottom: '1px solid var(--border)' }}>
                <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.8125rem' }}>{user?.name}</div>
                <div style={{ fontSize: '0.6875rem', color: 'var(--text-muted)' }}>{user?.email}</div>
              </div>
              <NavLink
                to={`/${user?.role}/profile`}
                className="dropdown-item"
                onClick={() => setProfileOpen(false)}
              >
                <User size={14} /> Profile & Settings
              </NavLink>
              <div style={{ height: 1, background: 'var(--border)', margin: '2px 0' }} />
              <div
                className="dropdown-item"
                onClick={handleLogout}
                style={{ color: '#f87171' }}
              >
                <LogOut size={14} /> Sign Out
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
