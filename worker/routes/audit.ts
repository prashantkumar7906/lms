import type { ApiResponse, AuthSession } from '../types/api';
import { requireRole } from '../middleware/role';

const AUDIT_LOGS_DB = [
  { id: 'AUD_01', adminName: 'Dr. Sarah Jenkins', action: 'COURSE_PUBLISHED', entity: 'Python Programming Masterclass', timestamp: '2026-06-01 09:00:00' },
  { id: 'AUD_02', adminName: 'Dr. Sarah Jenkins', action: 'ASSIGNMENT_CREATED', entity: 'Functional Calculator with Error Handlers', timestamp: '2026-07-15 10:30:00' },
  { id: 'AUD_03', adminName: 'Prof. Rajesh Menon', action: 'GRADE_SUBMITTED', entity: 'Ananya Singh (Score: 98)', timestamp: '2026-08-10 14:00:00' },
  { id: 'AUD_04', adminName: 'Dr. Sarah Jenkins', action: 'STUDENT_STATUS_FLAGGED', entity: 'Rahul Verma (Status: AT_RISK)', timestamp: '2026-08-10 16:00:00' },
];

export async function handleAuditRoutes(
  request: Request,
  pathname: string,
  method: string,
  user: AuthSession['user'] | null
): Promise<Response> {
  const rbac = requireRole(user?.role, ['ADMIN', 'SUPER_ADMIN']);
  if (!rbac.allowed) {
    return Response.json(rbac.errorResponse, { status: 403 });
  }

  if (pathname === '/api/admin/audit-logs' && method === 'GET') {
    return Response.json({ success: true, data: { auditLogs: AUDIT_LOGS_DB } } as ApiResponse);
  }

  return Response.json({ success: false, error: { code: 'NOT_FOUND', message: 'Audit route not found.' } }, { status: 404 });
}
