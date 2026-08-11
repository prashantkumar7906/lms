import type { ApiResponse, AuthSession } from '../types/api';
import { requireRole } from '../middleware/role';

const STUDENTS_DB = [
  { id: 'STU001', name: 'Prashant Kumar', program: 'MCA', semester: 3, progress: 72, performance: 84, status: 'active', courses: 6, email: 'prashant@university.edu', phone: '+1 (555) 234-5678', department: 'Computer Science' },
  { id: 'STU002', name: 'Aman Sharma',    program: 'MCA', semester: 3, progress: 68, performance: 79, status: 'active', courses: 6, email: 'aman@university.edu', phone: '+1 (555) 234-5679', department: 'Computer Science' },
  { id: 'STU003', name: 'Rahul Verma',    program: 'MCA', semester: 3, progress: 55, performance: 62, status: 'at_risk', courses: 5, email: 'rahul@university.edu', phone: '+1 (555) 234-5680', department: 'Computer Science' },
  { id: 'STU004', name: 'Ananya Singh',   program: 'MCA', semester: 3, progress: 81, performance: 91, status: 'active', courses: 6, email: 'ananya@university.edu', phone: '+1 (555) 234-5681', department: 'Computer Science' },
  { id: 'STU005', name: 'Neha Patel',     program: 'MCA', semester: 3, progress: 76, performance: 82, status: 'active', courses: 6, email: 'neha@university.edu', phone: '+1 (555) 234-5682', department: 'Computer Science' },
  { id: 'STU006', name: 'Arjun Mehta',    program: 'MCA', semester: 3, progress: 44, performance: 58, status: 'at_risk', courses: 4, email: 'arjun@university.edu', phone: '+1 (555) 234-5683', department: 'Computer Science' },
  { id: 'STU007', name: 'Divya Krishnan', program: 'MCA', semester: 3, progress: 70, performance: 77, status: 'active', courses: 6, email: 'divya@university.edu', phone: '+1 (555) 234-5684', department: 'Computer Science' },
  { id: 'STU008', name: 'Siddharth Joshi',program: 'MCA', semester: 3, progress: 88, performance: 93, status: 'active', courses: 6, email: 'siddharth@university.edu', phone: '+1 (555) 234-5685', department: 'Computer Science' },
  { id: 'STU009', name: 'Pooja Iyer',     program: 'MCA', semester: 2, progress: 62, performance: 71, status: 'active', courses: 5, email: 'pooja@university.edu', phone: '+1 (555) 234-5686', department: 'Computer Science' },
  { id: 'STU010', name: 'Karan Bhatia',   program: 'MCA', semester: 2, progress: 35, performance: 49, status: 'inactive', courses: 3, email: 'karan@university.edu', phone: '+1 (555) 234-5687', department: 'Computer Science' },
  { id: 'STU011', name: 'Sneha Rawat',    program: 'BCA', semester: 5, progress: 79, performance: 86, status: 'active', courses: 5, email: 'sneha@university.edu', phone: '+1 (555) 234-5688', department: 'Computer Applications' },
  { id: 'STU012', name: 'Varun Mishra',   program: 'BCA', semester: 5, progress: 67, performance: 73, status: 'active', courses: 5, email: 'varun@university.edu', phone: '+1 (555) 234-5689', department: 'Computer Applications' },
];

export async function handleStudentRoutes(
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

  // ── GET /api/admin/students ───────────────────────────────────────
  if (pathname === '/api/admin/students' && method === 'GET') {
    return Response.json({ success: true, data: { students: STUDENTS_DB } } as ApiResponse);
  }

  // ── GET /api/admin/students/:id ───────────────────────────────────
  if (pathname.startsWith('/api/admin/students/') && method === 'GET') {
    const studentId = pathname.replace('/api/admin/students/', '');
    const student = STUDENTS_DB.find(s => s.id === studentId) || STUDENTS_DB[0];
    return Response.json({ success: true, data: { student } } as ApiResponse);
  }

  // ── PUT /api/admin/students/:id/status ────────────────────────────
  if (pathname.includes('/status') && method === 'PUT') {
    return Response.json({ success: true, data: { message: 'Student status updated successfully.' } } as ApiResponse);
  }

  return Response.json({ success: false, error: { code: 'NOT_FOUND', message: 'Student route not found.' } }, { status: 404 });
}
