import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import { BRANDING } from '../../config/branding';
import {
  LayoutDashboard, BookOpen, ClipboardList, BarChart3, Award,
  FolderOpen, Bell, User, ChevronLeft, ChevronRight, LogOut,
  GraduationCap, Users, BookMarked, FileText, Settings,
  TrendingUp, Megaphone, ChevronDown, Trophy, Shield
} from 'lucide-react';

interface NavItem {
  label: string;
  icon: React.ReactNode;
  path: string;
  badge?: string | number;
}

interface NavGroup {
  label?: string;
  items: NavItem[];
}

const STUDENT_NAV: NavGroup[] = [
  {
    label: 'MAIN',
    items: [
      { label: 'Dashboard',    icon: <LayoutDashboard size={17} strokeWidth={2} />, path: '/student/dashboard' },
      { label: 'My Courses',   icon: <BookOpen size={17} strokeWidth={2} />,        path: '/student/courses' },
      { label: 'Assignments',  icon: <ClipboardList size={17} strokeWidth={2} />,   path: '/student/assignments', badge: '3' },
      { label: 'Assessments',  icon: <FileText size={17} strokeWidth={2} />,        path: '/student/assessments' },
    ],
  },
  {
    label: 'LEARNING & STATS',
    items: [
      { label: 'Leaderboard',  icon: <Trophy size={17} strokeWidth={2} />,          path: '/student/leaderboard' },
      { label: 'Progress',     icon: <BarChart3 size={17} strokeWidth={2} />,       path: '/student/progress' },
      { label: 'Resources',    icon: <FolderOpen size={17} strokeWidth={2} />,      path: '/student/resources' },
      { label: 'Certificates', icon: <Award size={17} strokeWidth={2} />,           path: '/student/certificates' },
    ],
  },
  {
    label: 'ACCOUNT',
    items: [
      { label: 'Notifications', icon: <Bell size={17} strokeWidth={2} />,          path: '/student/notifications', badge: '2' },
      { label: 'Profile',       icon: <User size={17} strokeWidth={2} />,          path: '/student/profile' },
    ],
  },
];

const ADMIN_NAV: NavGroup[] = [
  {
    label: 'MAIN',
    items: [
      { label: 'Dashboard',    icon: <LayoutDashboard size={17} strokeWidth={2} />, path: '/admin/dashboard' },
    ],
  },
  {
    label: 'MANAGEMENT',
    items: [
      { label: 'Students',     icon: <Users size={17} strokeWidth={2} />,           path: '/admin/students' },
      { label: 'Courses',      icon: <BookMarked size={17} strokeWidth={2} />,      path: '/admin/courses' },
      { label: 'Assignments',  icon: <ClipboardList size={17} strokeWidth={2} />,   path: '/admin/assignments', badge: '14' },
      { label: 'Assessments',  icon: <FileText size={17} strokeWidth={2} />,        path: '/admin/assessments' },
    ],
  },
  {
    label: 'INSIGHTS',
    items: [
      { label: 'Analytics',    icon: <TrendingUp size={17} strokeWidth={2} />,      path: '/admin/analytics' },
      { label: 'Reports',      icon: <BarChart3 size={17} strokeWidth={2} />,       path: '/admin/reports' },
    ],
  },
  {
    label: 'SYSTEM',
    items: [
      { label: 'Notifications', icon: <Megaphone size={17} strokeWidth={2} />,     path: '/admin/notifications' },
      { label: 'Settings',      icon: <Settings size={17} strokeWidth={2} />,      path: '/admin/settings' },
    ],
  },
];

interface Props {
  collapsed: boolean;
  onCollapse: (v: boolean) => void;
}

export function Sidebar({ collapsed, onCollapse }: Props) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);

  const groups = user?.role === 'admin' ? ADMIN_NAV : STUDENT_NAV;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const initials = user?.name
    ? user.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
    : 'U';

  return (
    <aside
      style={{
        width: collapsed ? '68px' : '240px',
        minWidth: collapsed ? '68px' : '240px',
        height: '100vh',
        background: 'var(--bg-surface)',
        borderRight: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        transition: 'width 0.22s cubic-bezier(0.16,1,0.3,1), min-width 0.22s cubic-bezier(0.16,1,0.3,1), background-color var(--transition-base), border-color var(--transition-base)',
        position: 'relative',
        zIndex: 20,
        flexShrink: 0,
        overflowX: 'hidden',
      }}
    >
      {/* Brand Header */}
      <div
        style={{
          padding: collapsed ? '18px 0' : '18px 18px',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          minHeight: 64,
          justifyContent: collapsed ? 'center' : 'flex-start',
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            background: 'var(--accent-green)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            boxShadow: '0 2px 8px rgba(57, 168, 65, 0.3)',
          }}
        >
          <GraduationCap size={20} color="#ffffff" strokeWidth={2.2} />
        </div>
        {!collapsed && (
          <div style={{ overflow: 'hidden' }}>
            <div style={{ fontWeight: 800, fontSize: '0.9375rem', color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
              {BRANDING.name}
            </div>
            <div style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
              {user?.role === 'admin' ? 'Admin Console' : 'Learning Portal'}
            </div>
          </div>
        )}
      </div>

      {/* Navigation Groups */}
      <nav style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', padding: '14px 10px' }}>
        {groups.map((group, gi) => (
          <div key={gi} style={{ marginBottom: 12 }}>
            {group.label && !collapsed && (
              <div
                className="text-label"
                style={{
                  color: 'var(--text-muted)',
                  padding: '8px 10px 4px',
                  fontSize: '0.6875rem',
                  letterSpacing: '0.08em',
                }}
              >
                {group.label}
              </div>
            )}
            {group.items.map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                title={collapsed ? item.label : undefined}
                style={{
                  justifyContent: collapsed ? 'center' : 'space-between',
                  padding: collapsed ? '10px 0' : '8px 12px',
                  marginBottom: 2,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ flexShrink: 0, display: 'flex', alignItems: 'center' }}>{item.icon}</span>
                  {!collapsed && <span style={{ fontSize: '0.875rem' }}>{item.label}</span>}
                </div>
                {!collapsed && item.badge && (
                  <span
                    className="badge"
                    style={{
                      background: 'rgba(57,168,65,0.15)',
                      color: 'var(--accent-green)',
                      border: '1px solid rgba(57,168,65,0.25)',
                      padding: '1px 6px',
                      fontSize: '0.625rem',
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      {/* User Profile & Collapse at Bottom */}
      <div style={{ borderTop: '1px solid var(--border)', padding: '10px 10px 12px' }}>
        {/* Profile trigger card */}
        <div
          onClick={() => !collapsed && setProfileOpen(p => !p)}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: collapsed ? 'center' : 'space-between',
            padding: collapsed ? '8px 0' : '8px 10px',
            borderRadius: 10,
            cursor: 'pointer',
            background: profileOpen ? 'var(--bg-elevated)' : 'transparent',
            transition: 'background 0.15s ease',
          }}
          onMouseEnter={e => {
            if (!profileOpen) (e.currentTarget as HTMLElement).style.background = 'var(--bg-elevated)';
          }}
          onMouseLeave={e => {
            if (!profileOpen) (e.currentTarget as HTMLElement).style.background = 'transparent';
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, overflow: 'hidden' }}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                background: 'rgba(57,168,65,0.15)',
                border: '1.5px solid rgba(57,168,65,0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: '0.75rem',
                color: 'var(--accent-green)',
                flexShrink: 0,
              }}
            >
              {initials}
            </div>
            {!collapsed && (
              <div style={{ overflow: 'hidden' }}>
                <div
                  style={{
                    color: 'var(--text-primary)',
                    fontWeight: 600,
                    fontSize: '0.8125rem',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    lineHeight: 1.2,
                  }}
                >
                  {user?.name || 'User'}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                  <span
                    className="badge"
                    style={{
                      background: user?.role === 'admin' ? 'rgba(134,77,122,0.2)' : 'rgba(57,168,65,0.15)',
                      color: user?.role === 'admin' ? 'var(--accent-purple)' : 'var(--accent-green)',
                      padding: '1px 5px',
                      fontSize: '0.625rem',
                      border: 'none',
                    }}
                  >
                    {user?.role || 'student'}
                  </span>
                </div>
              </div>
            )}
          </div>
          {!collapsed && (
            <ChevronDown
              size={14}
              style={{
                flexShrink: 0,
                color: 'var(--text-muted)',
                transform: profileOpen ? 'rotate(180deg)' : 'none',
                transition: 'transform 0.2s ease',
              }}
            />
          )}
        </div>

        {/* Profile quick dropdown */}
        {profileOpen && !collapsed && (
          <div className="dropdown" style={{ margin: '6px 0 2px', borderRadius: 10 }}>
            <NavLink
              to={`/${user?.role}/profile`}
              className="dropdown-item"
              onClick={() => setProfileOpen(false)}
            >
              <User size={14} /> View Profile
            </NavLink>
            <div
              className="dropdown-item"
              onClick={handleLogout}
              style={{ color: 'var(--accent-red)' }}
            >
              <LogOut size={14} /> Sign Out
            </div>
          </div>
        )}

        {/* Sidebar Collapse Toggle */}
        <button
          onClick={() => onCollapse(!collapsed)}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '6px',
            marginTop: 6,
            background: 'none',
            border: '1px solid var(--border)',
            borderRadius: 8,
            color: 'var(--text-muted)',
            cursor: 'pointer',
            transition: 'background 0.15s ease, color 0.15s ease, border-color 0.15s ease',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.background = 'var(--bg-elevated)';
            (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)';
            (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-light)';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.background = 'none';
            (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)';
            (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
          }}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>
    </aside>
  );
}
