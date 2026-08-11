import type { ApiResponse, AuthSession } from '../types/api';
import { ProgressEngine } from '../services/progressEngine';

export async function handleProgressRoutes(
  request: Request,
  pathname: string,
  method: string,
  user: AuthSession['user'] | null
): Promise<Response> {
  // ── GET /api/student/progress ─────────────────────────────────────
  if (pathname === '/api/student/progress' && method === 'GET') {
    const rawData = {
      enrollments: [
        { courseId: 'CRS_01', courseTitle: 'Python Programming Masterclass', courseCode: 'MCA301', status: 'ACTIVE' as const, totalLessons: 25, completedLessons: 18 },
        { courseId: 'CRS_02', courseTitle: 'Data Structures & Algorithms', courseCode: 'MCA302', status: 'ACTIVE' as const, totalLessons: 28, completedLessons: 20 },
        { courseId: 'CRS_03', courseTitle: 'Object-Oriented Programming', courseCode: 'MCA303', status: 'ACTIVE' as const, totalLessons: 20, completedLessons: 15 },
        { courseId: 'CRS_04', courseTitle: 'Database Management Systems', courseCode: 'MCA304', status: 'ACTIVE' as const, totalLessons: 22, completedLessons: 16 },
        { courseId: 'CRS_05', courseTitle: 'Computer Networks & Protocols', courseCode: 'MCA306', status: 'COMPLETED' as const, totalLessons: 18, completedLessons: 18 },
        { courseId: 'CRS_06', courseTitle: 'Full-Stack Web Development', courseCode: 'MCA308', status: 'ACTIVE' as const, totalLessons: 24, completedLessons: 8 },
      ],
      recentActivityDates: [
        '2026-08-11T09:00:00Z',
        '2026-08-10T14:30:00Z',
        '2026-08-09T11:00:00Z',
        '2026-08-08T16:00:00Z',
        '2026-08-07T10:00:00Z',
        '2026-08-06T15:00:00Z',
        '2026-08-05T12:00:00Z',
      ],
      assessmentScores: [
        { subject: 'Python Fundamentals', score: 91, course: 'Python Programming' },
        { subject: 'Functions & Scope', score: 88, course: 'Python Programming' },
        { subject: 'OOP Design Patterns', score: 76, course: 'OOP' },
        { subject: 'Trees & Graphs', score: 76, course: 'Data Structures' },
        { subject: 'SQL & Normalization', score: 79, course: 'DBMS' },
      ],
    };

    const calculatedProgress = ProgressEngine.calculate(rawData);

    return Response.json({
      success: true,
      data: calculatedProgress,
    } as ApiResponse);
  }

  // ── POST /api/student/progress/lesson ─────────────────────────────
  if (pathname === '/api/student/progress/lesson' && method === 'POST') {
    return Response.json({
      success: true,
      data: {
        message: 'Lesson marked as completed successfully.',
        updatedProgressPercentage: 76,
      },
    } as ApiResponse);
  }

  return Response.json({ success: false, error: { code: 'NOT_FOUND', message: 'Progress route not found.' } }, { status: 404 });
}
