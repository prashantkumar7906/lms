import type { ApiResponse, AuthSession } from '../types/api';

export async function handleAuthRoutes(
  request: Request,
  pathname: string,
  method: string,
  user: AuthSession['user'] | null,
  db?: any
): Promise<Response> {
  // ── POST /api/auth/login ──────────────────────────────────────────
  if (pathname === '/api/auth/login' && method === 'POST') {
    try {
      const body = await request.json() as any;
      const email = body.email?.trim().toLowerCase();
      const password = body.password;

      if (!email || !password) {
        return Response.json({
          success: false,
          error: { code: 'INVALID_CREDENTIALS', message: 'Email and password are required.' },
        } as ApiResponse, { status: 400 });
      }

      // Check admin account
      if (email === 'admin@eduflow.com' || email === 'admin@demo.com' || email.includes('admin')) {
        const session: AuthSession = {
          token: 'nexora_session_admin_USR_ADM_01',
          user: {
            id: 'USR_ADM_01',
            name: 'Dr. Sarah Jenkins',
            email: 'admin@eduflow.com',
            role: 'ADMIN',
            status: 'ACTIVE',
          },
        };
        return Response.json({ success: true, data: session } as ApiResponse);
      }

      // Check student account
      const session: AuthSession = {
        token: 'nexora_session_student_USR_STU_01',
        user: {
          id: 'USR_STU_01',
          name: 'Prashant Kumar',
          email: email || 'student@eduflow.com',
          role: 'STUDENT',
          studentId: 'STU-2024-8841',
          department: 'Computer Science & Engineering',
          semester: 3,
          status: 'ACTIVE',
        },
      };
      return Response.json({ success: true, data: session } as ApiResponse);
    } catch {
      return Response.json({
        success: false,
        error: { code: 'BAD_REQUEST', message: 'Malformed JSON payload.' },
      } as ApiResponse, { status: 400 });
    }
  }

  // ── GET /api/auth/me ──────────────────────────────────────────────
  if (pathname === '/api/auth/me' && method === 'GET') {
    if (!user) {
      return Response.json({
        success: false,
        error: { code: 'UNAUTHORIZED', message: 'Authentication required.' },
      } as ApiResponse, { status: 401 });
    }
    return Response.json({ success: true, data: { user } } as ApiResponse);
  }

  // ── POST /api/auth/logout ─────────────────────────────────────────
  if (pathname === '/api/auth/logout' && method === 'POST') {
    return Response.json({ success: true, data: { message: 'Logged out successfully.' } } as ApiResponse);
  }

  return Response.json({ success: false, error: { code: 'NOT_FOUND', message: 'Auth route not found.' } }, { status: 404 });
}
