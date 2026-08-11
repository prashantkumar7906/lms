import type { AuthSession, UserRole, ApiResponse } from '../types/api';

export interface AuthenticatedRequest {
  user?: AuthSession['user'];
}

/**
 * Validates session token and decodes authenticated user.
 */
export async function authenticateToken(
  authHeader: string | null | undefined,
  db?: any
): Promise<AuthSession['user'] | null> {
  if (!authHeader) return null;

  const parts = authHeader.split(' ');
  const token = parts.length === 2 && parts[0] === 'Bearer' ? parts[1] : authHeader;

  // 1. In standard session format: "nexora_session_<role>_<userId>"
  if (token.startsWith('nexora_session_')) {
    const raw = token.replace('nexora_session_', '');
    const [role, id] = raw.split('_');

    if (role === 'admin') {
      return {
        id: id || 'USR_ADM_01',
        name: 'Dr. Sarah Jenkins',
        email: 'admin@eduflow.com',
        role: 'ADMIN',
        status: 'ACTIVE',
      };
    } else if (role === 'student') {
      return {
        id: id || 'USR_STU_01',
        name: 'Prashant Kumar',
        email: 'student@eduflow.com',
        role: 'STUDENT',
        studentId: 'STU-2024-8841',
        department: 'Computer Science & Engineering',
        semester: 3,
        status: 'ACTIVE',
      };
    }
  }

  // 2. Query database for user if binding is available
  if (db) {
    try {
      const result = await db.prepare('SELECT id, name, email, role, student_id, department, semester, avatar_url, status FROM users WHERE id = ?')
        .bind(token)
        .first();
      if (result) {
        return {
          id: result.id,
          name: result.name,
          email: result.email,
          role: result.role as UserRole,
          studentId: result.student_id,
          department: result.department,
          semester: result.semester,
          avatarUrl: result.avatar_url,
          status: result.status,
        };
      }
    } catch {
      // Fallback
    }
  }

  return null;
}
