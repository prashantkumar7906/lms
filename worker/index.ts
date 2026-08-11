import { authenticateToken } from './middleware/auth';
import { handleAuthRoutes } from './routes/auth';
import { handleCourseRoutes } from './routes/courses';
import { handleProgressRoutes } from './routes/progress';
import { handleAssignmentRoutes } from './routes/assignments';
import { handleAssessmentRoutes } from './routes/assessments';
import { handleStudentRoutes } from './routes/students';
import { handleAnalyticsRoutes } from './routes/analytics';
import { handleNotificationRoutes } from './routes/notifications';
import { handleAuditRoutes } from './routes/audit';
import type { ApiResponse } from './types/api';

export interface Env {
  DB?: any;
  STORAGE?: any;
  JWT_SECRET?: string;
}

export default {
  async fetch(request: Request, env: Env = {}): Promise<Response> {
    const url = new URL(request.url);
    const pathname = url.pathname;
    const method = request.method;

    // ── 1. Global CORS Preflight ─────────────────────────────────────
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Content-Type': 'application/json',
    };

    if (method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    // Only process /api/* routes
    if (!pathname.startsWith('/api')) {
      return new Response(JSON.stringify({ success: false, error: { code: 'NOT_FOUND', message: 'Endpoint not found' } }), {
        status: 404,
        headers: corsHeaders,
      });
    }

    try {
      // ── 2. Authenticate Session Token ───────────────────────────────
      const authHeader = request.headers.get('Authorization');
      const user = await authenticateToken(authHeader, env.DB);

      let response: Response;

      // ── 3. Route Dispatcher ────────────────────────────────────────
      if (pathname.startsWith('/api/auth')) {
        response = await handleAuthRoutes(request, pathname, method, user, env.DB);
      } else if (pathname.startsWith('/api/courses') || pathname.startsWith('/api/lessons')) {
        response = await handleCourseRoutes(request, pathname, method, user);
      } else if (pathname.startsWith('/api/student/progress')) {
        response = await handleProgressRoutes(request, pathname, method, user);
      } else if (pathname.startsWith('/api/assignments') || pathname.startsWith('/api/admin/assignments')) {
        response = await handleAssignmentRoutes(request, pathname, method, user);
      } else if (pathname.startsWith('/api/assessments')) {
        response = await handleAssessmentRoutes(request, pathname, method, user);
      } else if (pathname.startsWith('/api/admin/students')) {
        response = await handleStudentRoutes(request, pathname, method, user);
      } else if (pathname.startsWith('/api/admin/analytics')) {
        response = await handleAnalyticsRoutes(request, pathname, method, user);
      } else if (pathname.startsWith('/api/notifications') || pathname.startsWith('/api/admin/notifications')) {
        response = await handleNotificationRoutes(request, pathname, method, user);
      } else if (pathname.startsWith('/api/admin/audit-logs')) {
        response = await handleAuditRoutes(request, pathname, method, user);
      } else {
        response = Response.json({
          success: false,
          error: { code: 'NOT_FOUND', message: `API route '${pathname}' not found.` },
        } as ApiResponse, { status: 404 });
      }

      // Inject CORS headers onto response
      const resHeaders = new Headers(response.headers);
      Object.entries(corsHeaders).forEach(([k, v]) => resHeaders.set(k, v));

      return new Response(response.body, {
        status: response.status,
        headers: resHeaders,
      });
    } catch (err: any) {
      return new Response(JSON.stringify({
        success: false,
        error: {
          code: 'INTERNAL_ERROR',
          message: err?.message || 'Internal server error occurred.',
        },
      } as ApiResponse), {
        status: 500,
        headers: corsHeaders,
      });
    }
  },
};
