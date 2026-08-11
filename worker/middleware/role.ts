import type { UserRole, ApiResponse } from '../types/api';

/**
 * Validates whether the authenticated user possesses the required role.
 */
export function requireRole(userRole: UserRole | undefined, allowedRoles: UserRole[]): { allowed: boolean; errorResponse?: ApiResponse } {
  if (!userRole) {
    return {
      allowed: false,
      errorResponse: {
        success: false,
        error: {
          code: 'UNAUTHORIZED',
          message: 'Authentication session required to access this endpoint.',
        },
      },
    };
  }

  if (!allowedRoles.includes(userRole)) {
    return {
      allowed: false,
      errorResponse: {
        success: false,
        error: {
          code: 'FORBIDDEN',
          message: `Forbidden: role '${userRole}' does not have sufficient permissions. Required: ${allowedRoles.join(', ')}`,
        },
      },
    };
  }

  return { allowed: true };
}
