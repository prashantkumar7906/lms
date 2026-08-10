import { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { Menu, X } from 'lucide-react';

// Page title mapping
const PAGE_TITLES: Record<string, { title: string; breadcrumb?: { label: string; path?: string }[] }> = {
  '/student/dashboard':    { title: 'Dashboard' },
  '/student/courses':      { title: 'My Courses' },
  '/student/assignments':  { title: 'Assignments' },
  '/student/assessments':  { title: 'Assessments' },
  '/student/leaderboard':  { title: 'Leaderboard' },
  '/student/progress':     { title: 'Progress' },
  '/student/certificates': { title: 'Certificates' },
  '/student/resources':    { title: 'Resources' },
  '/student/notifications':{ title: 'Notifications' },
  '/student/profile':      { title: 'Profile' },
  '/admin/dashboard':      { title: 'Dashboard' },
  '/admin/students':       { title: 'Students' },
  '/admin/courses':        { title: 'Course Management' },
  '/admin/assignments':    { title: 'Assignments' },
  '/admin/assessments':    { title: 'Assessments' },
  '/admin/analytics':      { title: 'Analytics' },
  '/admin/reports':        { title: 'Reports' },
  '/admin/notifications':  { title: 'Notifications' },
  '/admin/settings':       { title: 'Settings' },
};

function getPageMeta(pathname: string) {
  // Exact match first
  if (PAGE_TITLES[pathname]) return PAGE_TITLES[pathname];
  // Partial match
  for (const [key, value] of Object.entries(PAGE_TITLES)) {
    if (pathname.startsWith(key + '/')) return value;
  }
  return { title: 'EduFlow LMS' };
}

export function AppShell() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation();

  const pageMeta = getPageMeta(location.pathname);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: 'var(--bg-base)' }}>
      {/* Mobile overlay */}
      {isMobile && mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(5, 9, 18, 0.8)',
            zIndex: 30,
            backdropFilter: 'blur(2px)',
          }}
        />
      )}

      {/* Sidebar */}
      <div
        style={
          isMobile
            ? {
                position: 'fixed',
                left: mobileOpen ? 0 : -240,
                top: 0,
                bottom: 0,
                zIndex: 40,
                transition: 'left 0.25s cubic-bezier(0.16,1,0.3,1)',
              }
            : {}
        }
      >
        <Sidebar collapsed={isMobile ? false : collapsed} onCollapse={setCollapsed} />
      </div>

      {/* Main area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflow: 'hidden' }}>
        {/* Mobile hamburger */}
        {isMobile && (
          <div
            style={{
              position: 'absolute',
              top: 14,
              left: 14,
              zIndex: 11,
            }}
          >
            <button
              onClick={() => setMobileOpen(p => !p)}
              className="btn btn-ghost btn-sm"
              style={{ padding: 8, borderRadius: 10, background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        )}

        <Topbar pageTitle={pageMeta.title} breadcrumb={pageMeta.breadcrumb} />

        {/* Page content */}
        <main
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: isMobile ? '20px 16px' : '28px 28px',
          }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
