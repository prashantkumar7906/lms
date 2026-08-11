import type { ApiResponse, AuthSession } from '../types/api';

const ASSIGNMENTS_DB = [
  {
    id: 'ASG_01',
    courseId: 'CRS_01',
    courseName: 'Python Programming Masterclass',
    courseCode: 'MCA301',
    title: 'Functional Calculator with Error Handlers',
    dueDate: '2026-08-11',
    maxScore: 100,
    status: 'SUBMITTED',
    score: null,
    description: 'Build a fully functional calculator using Python functions. Implement arithmetic operations, input type validation, and edge-case error logging.',
    instructions: [
      'Implement add, subtract, multiply, and divide operations.',
      'Wrap operations in custom validation decorators.',
      'Ensure zero divisor exceptions are logged cleanly.',
      'Write 10 test case assertions.',
    ],
  },
  {
    id: 'ASG_02',
    courseId: 'CRS_02',
    courseName: 'Data Structures & Algorithms',
    courseCode: 'MCA302',
    title: 'Binary Search Tree Implementation',
    dueDate: '2026-08-14',
    maxScore: 100,
    status: 'IN_PROGRESS',
    score: null,
    description: 'Construct a self-balancing BST with inorder, preorder, and postorder traversals and asymptotic complexity analysis.',
    instructions: [
      'Define TreeNode structure with value, left, and right pointers.',
      'Implement recursive insertion, deletion, and search.',
      'Measure performance across 10,000 random inputs.',
    ],
  },
  {
    id: 'ASG_03',
    courseId: 'CRS_03',
    courseName: 'Object-Oriented Programming',
    courseCode: 'MCA303',
    title: 'Design Pattern Implementation (Observer & Factory)',
    dueDate: '2026-08-08',
    maxScore: 100,
    status: 'GRADED',
    score: 91,
    description: 'Implement a loose-coupled event notification system using Observer and Abstract Factory design patterns.',
    instructions: [
      'Design EventPublisher and Subscriber interfaces.',
      'Provide thread-safe event queuing.',
    ],
  },
  {
    id: 'ASG_04',
    courseId: 'CRS_04',
    courseName: 'Database Management Systems',
    courseCode: 'MCA304',
    title: 'Database Schema Normalization & Query Tuning',
    dueDate: '2026-08-18',
    maxScore: 100,
    status: 'NOT_STARTED',
    score: null,
    description: 'Normalize an e-commerce order dataset into 3NF/BCNF with optimized composite indexes and explain query plans.',
    instructions: [
      'Eliminate transitive and partial dependencies.',
      'Generate execution plans for top 5 queries.',
    ],
  },
];

export async function handleAssignmentRoutes(
  request: Request,
  pathname: string,
  method: string,
  user: AuthSession['user'] | null
): Promise<Response> {
  // ── GET /api/assignments ──────────────────────────────────────────
  if (pathname === '/api/assignments' && method === 'GET') {
    return Response.json({ success: true, data: { assignments: ASSIGNMENTS_DB } } as ApiResponse);
  }

  // ── POST /api/assignments/submit ──────────────────────────────────
  if (pathname === '/api/assignments/submit' && method === 'POST') {
    try {
      const body = await request.json() as any;
      return Response.json({
        success: true,
        data: {
          message: 'Assignment submitted successfully. Awaiting instructor review.',
          submissionId: `SUB_${Date.now()}`,
          submittedAt: new Date().toISOString(),
        },
      } as ApiResponse);
    } catch {
      return Response.json({ success: false, error: { code: 'BAD_REQUEST', message: 'Invalid payload' } }, { status: 400 });
    }
  }

  // ── GET /api/admin/assignments ────────────────────────────────────
  if (pathname === '/api/admin/assignments' && method === 'GET') {
    const adminQueue = ASSIGNMENTS_DB.map(a => ({
      ...a,
      totalSubmitted: 42,
      pendingReview: a.status === 'SUBMITTED' || a.status === 'IN_PROGRESS' ? 14 : 0,
      avgGrade: a.score || 88,
    }));
    return Response.json({ success: true, data: { queue: adminQueue } } as ApiResponse);
  }

  // ── POST /api/admin/assignments/grade ─────────────────────────────
  if (pathname === '/api/admin/assignments/grade' && method === 'POST') {
    return Response.json({
      success: true,
      data: { message: 'Grade and qualitative feedback recorded successfully.' },
    } as ApiResponse);
  }

  return Response.json({ success: false, error: { code: 'NOT_FOUND', message: 'Assignment route not found.' } }, { status: 404 });
}
