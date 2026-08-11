// ── Mock Authentication Layer ─────────────────────────────────────────
export type UserRole = 'student' | 'admin' | 'faculty';

export interface MockUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  program?: string;
  studentId?: string;
  semester?: number;
  phone?: string;
  joinDate?: string;
  department?: string;
}

interface Credential {
  email: string;
  password: string;
  user: MockUser;
}

const CREDENTIALS: Credential[] = [
  {
    email: 'student@demo.com',
    password: 'student123',
    user: {
      id: 'u-001',
      name: 'Prashant Kumar',
      email: 'student@demo.com',
      role: 'student',
      program: 'MCA',
      studentId: 'STU001',
      semester: 3,
      phone: '+91 98765 43210',
      joinDate: '2025-07-15',
      department: 'Computer Science',
    },
  },
  {
    email: 'admin@demo.com',
    password: 'admin123',
    user: {
      id: 'u-002',
      name: 'Dr. Anjali Sharma',
      email: 'admin@demo.com',
      role: 'admin',
      joinDate: '2023-01-10',
      department: 'Academic Administration',
      phone: '+91 99887 76655',
    },
  },
];

export function authenticate(email: string, password: string): MockUser | null {
  const found = CREDENTIALS.find(
    c => c.email.toLowerCase() === email.toLowerCase() && c.password === password
  );
  return found ? found.user : null;
}

export function getDefaultRoute(role: UserRole): string {
  switch (role) {
    case 'student': return '/student/dashboard';
    case 'admin':   return '/admin/dashboard';
    case 'faculty': return '/faculty/dashboard';
    default:        return '/login';
  }
}

export const DEMO_CREDENTIALS = [
  { role: 'Student', email: 'student@demo.com', password: 'student123' },
  { role: 'Admin',   email: 'admin@demo.com',   password: 'admin123' },
];
