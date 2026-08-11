import { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { Menu, X } from 'lucide-react';
import { BRANDING } from '../../config/branding';

const PAGE_TITLES: Record<string, { title: string; breadcrumb?: { label: string; path?: string }[] }> = {
  '/student/dashboard':    { title: 'Student Dashboard', breadcrumb: [{ label: 'Student', path: '/student/dashboard' }, { label: 'Dashboard' }] },
  '/student/courses':      { title: 'My Courses & Curriculums', breadcrumb: [{ label: 'Student', path: '/student/dashboard' }, { label: 'Courses' }] },
  '/student/assignments':  { title: 'Assignments & Projects', breadcrumb: [{ label: 'Student', path: '/student/dashboard' }, { label: 'Assignments' }] },
  '/student/assessments':  { title: 'Assessments & Quizzes', breadcrumb: [{ label: 'Student', path: '/student/dashboard' }, { label: 'Assessments' }] },
  '/student/leaderboard':  { title: 'Class Leaderboard & Points', breadcrumb: [{ label: 'Student', path: '/student/dashboard' }, { label: 'Leaderboard' }] },
  '/student/progress':     { title: 'Academic Progress & Analytics', breadcrumb: [{ label: 'Student', path: '/student/dashboard' }, { label: 'Progress' }] },
  '/student/certificates': { title: 'Accredited Certificates', breadcrumb: [{ label: 'Student', path: '/student/dashboard' }, { label: 'Certificates' }] },
  '/student/resources':    { title: 'Learning Resources & Downloads', breadcrumb: [{ label: 'Student', path: '/student/dashboard' }, { label: 'Resources' }] },
  '/student/notifications':{ title: 'Student Notifications', breadcrumb: [{ label: 'Student', path: '/student/dashboard' }, { label: 'Notifications' }] },
  '/student/profile':      { title: 'Student Profile & Settings', breadcrumb: [{ label: 'Student', path: '/student/dashboard' }, { label: 'Profile' }] },
  
  '/admin/dashboard':      { title: 'Admin Command Console', breadcrumb: [{ label: 'Admin', path: '/admin/dashboard' }, { label: 'Dashboard' }] },
  '/admin/students':       { title: 'Student Directory & Cohorts', breadcrumb: [{ label: 'Admin', path: '/admin/dashboard' }, { label: 'Students' }] },
  '/admin/courses':        { title: 'Course Management & Curriculum Studio', breadcrumb: [{ label: 'Admin', path: '/admin/dashboard' }, { label: 'Courses' }] },
  '/admin/assignments':    { title: 'Assignment Review & Grading Queue', breadcrumb: [{ label: 'Admin', path: '/admin/dashboard' }, { label: 'Assignments' }] },
  '/admin/assessments':    { title: 'Assessment & Exam Builder', breadcrumb: [{ label: 'Admin', path: '/admin/dashboard' }, { label: 'Assessments' }] },
  '/admin/analytics':      { title: 'Institutional Telemetry & Analytics', breadcrumb: [{ label: 'Admin', path: '/admin/dashboard' }, { label: 'Analytics' }] },
  '/admin/reports':        { title: 'Academic Reports & Exports', breadcrumb: [{ label: 'Admin', path: '/admin/dashboard' }, { label: 'Reports' }] },
  '/admin/notifications':  { title: 'Broadcast Notifications', breadcrumb: [{ label: 'Admin', path: '/admin/dashboard' }, { label: 'Notifications' }] },
  '/admin/settings':       { title: 'System & Security Settings', breadcrumb: [{ label: 'Admin', path: '/admin/dashboard' }, { label: 'Settings' }] },
};

function getPageMeta(pathname: string) {
  if (PAGE_TITLES[pathname]) return PAGE_TITLES[pathname];
  for (const [key, value] of Object.entries(PAGE_TITLES)) {
    if (pathname.startsWith(key + '/')) {
      return {
        title: value.title,
        breadcrumb: [...(value.breadcrumb || []), { label: 'Detail View' }],
      };
    }
  }
  return { title: 'EduFlow LMS', breadcrumb: [{ label: 'Portal', path: '/' }, { label: 'Dashboard' }] };
}

export function AppShell() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation();

  const pageMeta = getPageMeta(location.pathname);

  useEffect(() => {
    document.title = `${pageMeta.title} | ${BRANDING.name}`;
  }, [pageMeta.title]);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: 'var(--bg-base)' }}>
      {/* Mobile Drawer Overlay */}
      {isMobile && mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(5, 9, 18, 0.85)',
            zIndex: 35,
            backdropFilter: 'blur(3px)',
          }}
        />
      )}

      {/* Sidebar Navigation */}
      <div
        style={
          isMobile
            ? {
                position: 'fixed',
                left: mobileOpen ? 0 : -250,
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

      {/* Main View Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflow: 'hidden' }}>
        {/* Mobile Hamburger Button */}
        {isMobile && (
          <div
            style={{
              position: 'fixed',
              top: 14,
              left: 14,
              zIndex: 30,
            }}
          >
            <button
              onClick={() => setMobileOpen(p => !p)}
              className="btn btn-ghost btn-sm"
              style={{
                padding: 7,
                borderRadius: 8,
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border)',
                color: 'var(--text-primary)',
              }}
              aria-label="Toggle navigation"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        )}

        <Topbar pageTitle={pageMeta.title} breadcrumb={pageMeta.breadcrumb} />

        {/* Scrollable Page Content */}
        <main
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: isMobile ? '16px 14px 28px' : '24px 28px 40px',
          }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
