import type { ApiResponse, AuthSession } from '../types/api';

const NOTIFICATIONS_DB = [
  { id: 'NOT_01', title: 'Assignment Due Soon', message: 'Functional Calculator assignment is due on Aug 11. Complete your test cases.', type: 'ASSIGNMENT', date: '2026-08-10T10:00:00', read: false },
  { id: 'NOT_02', title: 'New Resource Uploaded', message: 'Prof. Rajesh Menon uploaded "Functions & Decorators Notes" for Python Programming.', type: 'COURSE', date: '2026-08-10T08:30:00', read: false },
  { id: 'NOT_03', title: 'Assessment Graded: 91%', message: 'Your OOP Principles Assignment has been graded with a score of 91/100.', type: 'ACHIEVEMENT', date: '2026-08-09T14:20:00', read: true },
  { id: 'NOT_04', title: 'Control Structures Quiz Scheduled', message: 'Control Structures Quiz is scheduled for August 14. 25 questions, 35 minutes.', type: 'ASSESSMENT', date: '2026-08-08T11:00:00', read: true },
];

export async function handleNotificationRoutes(
  request: Request,
  pathname: string,
  method: string,
  user: AuthSession['user'] | null
): Promise<Response> {
  // ── GET /api/notifications ────────────────────────────────────────
  if (pathname === '/api/notifications' && method === 'GET') {
    return Response.json({ success: true, data: { notifications: NOTIFICATIONS_DB } } as ApiResponse);
  }

  // ── PUT /api/notifications/:id/read ───────────────────────────────
  if (pathname.includes('/read') && method === 'PUT') {
    return Response.json({ success: true, data: { message: 'Notification marked as read.' } } as ApiResponse);
  }

  // ── POST /api/admin/notifications/broadcast ───────────────────────
  if (pathname === '/api/admin/notifications/broadcast' && method === 'POST') {
    return Response.json({ success: true, data: { message: 'Announcement broadcast dispatched to all enrolled cohorts.' } } as ApiResponse);
  }

  return Response.json({ success: false, error: { code: 'NOT_FOUND', message: 'Notification route not found.' } }, { status: 404 });
}
