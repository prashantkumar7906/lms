import type { ApiResponse, AuthSession, AdminAnalyticsOverview } from '../types/api';
import { requireRole } from '../middleware/role';

const ANALYTICS_DATA: AdminAnalyticsOverview = {
  totalStudents: 1248,
  activeStudents: 1134,
  inactiveStudents: 114,
  atRiskStudents: 6,
  studentGrowthPercentage: 8.4,
  activeCoursesCount: 24,
  averagePerformanceScore: 76,
  averageSessionDurationMinutes: 42,
  completionRatePercentage: 68,
  pendingAssignmentReviews: 86,
  engagementSeries: [
    { week: 'Jul W1', active: 820, sessions: 1240 },
    { week: 'Jul W2', active: 890, sessions: 1380 },
    { week: 'Jul W3', active: 940, sessions: 1520 },
    { week: 'Jul W4', active: 870, sessions: 1290 },
    { week: 'Aug W1', active: 1020, sessions: 1680 },
    { week: 'Aug W2', active: 1134, sessions: 1890 },
  ],
  courseBenchmarks: [
    { course: 'Python', avgScore: 84, submissionRate: 95 },
    { course: 'DSA', avgScore: 76, submissionRate: 88 },
    { course: 'OOP', avgScore: 79, submissionRate: 92 },
    { course: 'DBMS', avgScore: 71, submissionRate: 80 },
    { course: 'Web Dev', avgScore: 82, submissionRate: 74 },
    { course: 'Networks', avgScore: 77, submissionRate: 98 },
  ],
  completionDonut: [
    { name: 'Completed', value: 68, color: '#39a841' },
    { name: 'In Progress', value: 24, color: '#3b82f6' },
    { name: 'Not Started', value: 8, color: '#1e2d42' },
  ],
  submissionDonut: [
    { name: 'Submitted', value: 74, color: '#39a841' },
    { name: 'Pending', value: 18, color: '#f99930' },
    { name: 'Late', value: 8, color: '#ef4444' },
  ],
};

export async function handleAnalyticsRoutes(
  request: Request,
  pathname: string,
  method: string,
  user: AuthSession['user'] | null
): Promise<Response> {
  // Server-side RBAC guard
  const rbac = requireRole(user?.role, ['ADMIN', 'SUPER_ADMIN', 'FACULTY']);
  if (!rbac.allowed) {
    return Response.json(rbac.errorResponse, { status: 403 });
  }

  // ── GET /api/admin/analytics/overview ─────────────────────────────
  if (pathname === '/api/admin/analytics/overview' && method === 'GET') {
    return Response.json({ success: true, data: ANALYTICS_DATA } as ApiResponse);
  }

  return Response.json({ success: false, error: { code: 'NOT_FOUND', message: 'Analytics route not found.' } }, { status: 404 });
}
