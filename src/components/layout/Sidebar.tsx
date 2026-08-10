import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import {
  LayoutDashboard, BookOpen, ClipboardList, BarChart3, Award,
  FolderOpen, Bell, User, ChevronLeft, ChevronRight, LogOut,
  GraduationCap, Users, BookMarked, FileText, Settings,
  TrendingUp, Megaphone, ChevronDown, Layers, Trophy
} from 'lucide-react';

interface NavItem {
  label: string;
  icon: React.ReactNode;
  path: string;
}

interface NavGroup {
  label?: string;
  items: NavItem[];
}

const STUDENT_NAV: NavGroup[] = [
  {
    items: [
      { label: 'Dashboard',   icon: <LayoutDashboard size={17} />, path: '/student/dashboard' },
    ],
  },
  {
    label: 'LEARNING',
    items: [
      { label: 'My Courses',   icon: <BookOpen size={17} />,      path: '/student/courses' },
      { label: 'Assignments',  icon: <ClipboardList size={17} />, path: '/student/assignments' },
      { label: 'Assessments',  icon: <FileText size={17} />,      path: '/student/assessments' },
      { label: 'Resources',    icon: <FolderOpen size={17} />,    path: '/student/resources' },
    ],
  },
  {
    label: 'PERFORMANCE',
    items: [
      { label: 'Leaderboard',  icon: <Trophy size={17} />,        path: '/student/leaderboard' },
      { label: 'Progress',     icon: <BarChart3 size={17} />,     path: '/student/progress' },
      { label: 'Certificates', icon: <Award size={17} />,         path: '/student/certificates' },
    ],
  },
  {
    label: 'ACCOUNT',
    items: [
      { label: 'Notifications', icon: <Bell size={17} />,  path: '/student/notifications' },
      { label: 'Profile',       icon: <User size={17} />,  path: '/student/profile' },
    ],
  },
];

const ADMIN_NAV: NavGroup[] = [
  {
    items: [
      { label: 'Dashboard',    icon: <LayoutDashboard size={17} />, path: '/admin/dashboard' },
    ],
  },
  {
    label: 'MANAGEMENT',
    items: [
      { label: 'Students',     icon: <Users size={17} />,      path: '/admin/students' },
      { label: 'Courses',      icon: <BookMarked size={17} />, path: '/admin/courses' },
      { label: 'Assignments',  icon: <ClipboardList size={17} />, path: '/admin/assignments' },
      { label: 'Assessments',  icon: <FileText size={17} />,   path: '/admin/assessments' },
    ],
  },
  {
    label: 'INSIGHTS',
    items: [
      { label: 'Analytics',    icon: <TrendingUp size={17} />, path: '/admin/analytics' },
      { label: 'Reports',      icon: <BarChart3 size={17} />,  path: '/admin/reports' },
    ],
  },
  {
    label: 'SYSTEM',
    items: [
      { label: 'Notifications', icon: <Megaphone size={17} />, path: '/admin/notifications' },
      { label: 'Settings',      icon: <Settings size={17} />,  path: '/admin/settings' },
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
        width: collapsed ? '64px' : '228px',
        minWidth: collapsed ? '64px' : '228px',
        height: '100vh',
        background: 'var(--bg-surface)',
        borderRight: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        transition: 'width 0.25s cubic-bezier(0.16,1,0.3,1), min-width 0.25s cubic-bezier(0.16,1,0.3,1)',
        position: 'relative',
        zIndex: 20,
        flexShrink: 0,
        overflowX: 'hidden',
      }}
    >
      {/* Logo */}
      <div
        style={{
          padding: collapsed ? '20px 0' : '20px 16px',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          minHeight: 64,
          justifyContent: collapsed ? 'center' : 'flex-start',
        }}
      >
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 10,
            background: 'var(--accent-green)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <GraduationCap size={18} color="#fff" />
        </div>
        {!collapsed && (
          <div style={{ overflow: 'hidden' }}>
            <div style={{ fontWeight: 700, fontSize: '0.9375rem', color: 'var(--text-primary)', whiteSpace: 'nowrap' }}>EduFlow</div>
            <div style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>LMS Platform</div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', padding: '12px 8px' }}>
        {groups.map((group, gi) => (
          <div key={gi} style={{ marginBottom: 4 }}>
            {group.label && !collapsed && (
              <div className="text-label" style={{ color: 'var(--text-muted)', padding: '12px 12px 4px', letterSpacing: '0.08em' }}>
                {group.label}
              </div>
            )}
            {group.items.map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                title={collapsed ? item.label : undefined}
                style={{ justifyContent: collapsed ? 'center' : 'flex-start', padding: collapsed ? '9px 0' : undefined }}
              >
                <span style={{ flexShrink: 0 }}>{item.icon}</span>
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      {/* User profile at bottom */}
      <div style={{ borderTop: '1px solid var(--border)', padding: '10px 8px' }}>
        <div
          className="sidebar-link"
          onClick={() => !collapsed && setProfileOpen(p => !p)}
          style={{
            cursor: 'pointer',
            justifyContent: collapsed ? 'center' : 'space-between',
            padding: collapsed ? '9px 0' : undefined,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, overflow: 'hidden' }}>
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
                flexShrink: 0,
              }}
            >
              {initials}
            </div>
            {!collapsed && (
              <div style={{ overflow: 'hidden' }}>
                <div className="text-body" style={{ color: 'var(--text-primary)', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {user?.name}
                </div>
                <div className="text-caption" style={{ color: 'var(--text-muted)', textTransform: 'capitalize' }}>{user?.role}</div>
              </div>
            )}
          </div>
          {!collapsed && <ChevronDown size={14} style={{ flexShrink: 0, color: 'var(--text-muted)', transform: profileOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />}
        </div>

        {profileOpen && !collapsed && (
          <div
            className="dropdown"
            style={{ margin: '4px 0 0', borderRadius: 12 }}
          >
            <NavLink to={`/${user?.role}/profile`} className="dropdown-item">
              <User size={14} /> View Profile
            </NavLink>
            <div
              className="dropdown-item"
              onClick={handleLogout}
              style={{ color: '#f87171', cursor: 'pointer' }}
            >
              <LogOut size={14} /> Sign Out
            </div>
          </div>
        )}

        {/* Collapse toggle */}
        <button
          onClick={() => onCollapse(!collapsed)}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '7px',
            marginTop: 4,
            background: 'none',
            border: '1px solid var(--border)',
            borderRadius: 8,
            color: 'var(--text-muted)',
            cursor: 'pointer',
            transition: 'background 0.15s, color 0.15s',
          }}
          onMouseEnter={e => { (e.target as HTMLElement).style.background = 'var(--bg-elevated)'; (e.target as HTMLElement).style.color = 'var(--text-primary)'; }}
          onMouseLeave={e => { (e.target as HTMLElement).style.background = 'none'; (e.target as HTMLElement).style.color = 'var(--text-muted)'; }}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>
    </aside>
  );
}
