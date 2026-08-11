import type { ApiResponse, AuthSession } from '../types/api';

const ASSESSMENTS_DB = [
  {
    id: 'ASM_01',
    courseId: 'CRS_01',
    courseName: 'Python Programming Masterclass',
    courseCode: 'MCA301',
    title: 'Python Fundamentals & Swiftness Arena',
    description: 'Timed assessment testing data types, control flow, functions, and algorithmic complexity.',
    durationMinutes: 20,
    totalQuestions: 4,
    maxScore: 20,
    passingPercentage: 70,
    status: 'PUBLISHED',
  },
  {
    id: 'ASM_02',
    courseId: 'CRS_02',
    courseName: 'Data Structures & Algorithms',
    courseCode: 'MCA302',
    title: 'Trees & Graph Traversal Challenge',
    description: 'Assessments on tree rotations, BFS/DFS traversal mechanics, and Dijkstra algorithm.',
    durationMinutes: 30,
    totalQuestions: 6,
    maxScore: 30,
    passingPercentage: 65,
    status: 'PUBLISHED',
  },
  {
    id: 'ASM_03',
    courseId: 'CRS_04',
    courseName: 'Database Management Systems',
    courseCode: 'MCA304',
    title: 'SQL Normalization & Indexing Diagnostic',
    description: 'Comprehensive diagnostic covering 3NF, BCNF anomalies, B-Trees, and query optimization.',
    durationMinutes: 25,
    totalQuestions: 5,
    maxScore: 25,
    passingPercentage: 75,
    status: 'PUBLISHED',
  },
];

const QUESTIONS_DB = [
  {
    id: 'QST_01',
    assessmentId: 'ASM_01',
    question: 'What is the average time complexity of a key lookup in a standard Python dictionary?',
    points: 5,
    explanation: 'Python dictionaries use open addressing hash tables with amortized O(1) lookup time.',
    options: [
      { id: 'OPT_01', text: 'O(1)', isCorrect: true },
      { id: 'OPT_02', text: 'O(n)', isCorrect: false },
      { id: 'OPT_03', text: 'O(log n)', isCorrect: false },
      { id: 'OPT_04', text: 'O(n log n)', isCorrect: false },
    ],
  },
  {
    id: 'QST_02',
    assessmentId: 'ASM_01',
    question: 'Which keyword is used to access and modify a variable in the nearest enclosing non-global scope?',
    points: 5,
    explanation: 'The `nonlocal` keyword allows rebinding variables in outer enclosing function scopes according to the LEGB rule.',
    options: [
      { id: 'OPT_05', text: 'global', isCorrect: false },
      { id: 'OPT_06', text: 'nonlocal', isCorrect: true },
      { id: 'OPT_07', text: 'enclosing', isCorrect: false },
      { id: 'OPT_08', text: 'outer', isCorrect: false },
    ],
  },
  {
    id: 'QST_03',
    assessmentId: 'ASM_01',
    question: 'What dunder method is executed when an object is used as a context manager inside a `with` statement?',
    points: 5,
    explanation: '`__enter__()` is called upon entering the with block, and `__exit__()` is called upon leaving.',
    options: [
      { id: 'OPT_09', text: '__enter__', isCorrect: true },
      { id: 'OPT_10', text: '__open__', isCorrect: false },
      { id: 'OPT_11', text: '__start__', isCorrect: false },
      { id: 'OPT_12', text: '__init__', isCorrect: false },
    ],
  },
  {
    id: 'QST_04',
    assessmentId: 'ASM_01',
    question: 'What is the result of evaluating bool([]) and bool([0]) in Python?',
    points: 5,
    explanation: 'An empty list [] evaluates to False, while a non-empty list [0] evaluates to True.',
    options: [
      { id: 'OPT_13', text: 'False and True', isCorrect: true },
      { id: 'OPT_14', text: 'True and False', isCorrect: false },
      { id: 'OPT_15', text: 'False and False', isCorrect: false },
      { id: 'OPT_16', text: 'True and True', isCorrect: false },
    ],
  },
];

const LEADERBOARD_DB = [
  { rank: 1, studentId: 'STU-2024-8842', name: 'Ananya Singh', accuracy: 100, avgSpeedSeconds: 14.2, speedBadge: '⚡ Lightning', basePoints: 1000, speedBonus: 280, streakBonus: 120, totalScore: 1400 },
  { rank: 2, studentId: 'STU-2024-8845', name: 'Siddharth Joshi', accuracy: 100, avgSpeedSeconds: 18.5, speedBadge: '🚀 Blazing', basePoints: 1000, speedBonus: 210, streakBonus: 100, totalScore: 1310 },
  { rank: 3, studentId: 'STU-2024-8841', name: 'Prashant Kumar', accuracy: 100, avgSpeedSeconds: 22.0, speedBadge: '🚀 Blazing', basePoints: 1000, speedBonus: 160, streakBonus: 80, totalScore: 1240, isCurrentUser: true },
  { rank: 4, studentId: 'STU-2024-8843', name: 'Aman Sharma', accuracy: 90, avgSpeedSeconds: 26.4, speedBadge: '⏱️ Fast', basePoints: 900, speedBonus: 80, streakBonus: 60, totalScore: 1040 },
  { rank: 5, studentId: 'STU-2024-8844', name: 'Neha Patel', accuracy: 85, avgSpeedSeconds: 31.0, speedBadge: '🎯 Steady', basePoints: 850, speedBonus: 40, streakBonus: 40, totalScore: 930 },
];

export async function handleAssessmentRoutes(
  request: Request,
  pathname: string,
  method: string,
  user: AuthSession['user'] | null
): Promise<Response> {
  // ── GET /api/assessments ──────────────────────────────────────────
  if (pathname === '/api/assessments' && method === 'GET') {
    return Response.json({ success: true, data: { assessments: ASSESSMENTS_DB } } as ApiResponse);
  }

  // ── GET /api/assessments/:id/questions ────────────────────────────
  if (pathname.includes('/questions') && method === 'GET') {
    return Response.json({ success: true, data: { questions: QUESTIONS_DB } } as ApiResponse);
  }

  // ── GET /api/assessments/leaderboard ──────────────────────────────
  if (pathname.includes('/leaderboard') && method === 'GET') {
    return Response.json({
      success: true,
      data: {
        title: 'Python Fundamentals Swiftness Arena',
        course: 'Python Programming (MCA301)',
        totalParticipants: 48,
        entries: LEADERBOARD_DB,
      },
    } as ApiResponse);
  }

  // ── POST /api/assessments/:id/attempt ─────────────────────────────
  if (pathname.includes('/attempt') && method === 'POST') {
    try {
      const body = await request.json() as any;
      const { answers = {}, durationSeconds = 120 } = body;

      let score = 0;
      QUESTIONS_DB.forEach(q => {
        const correctOpt = q.options.find(o => o.isCorrect);
        if (answers[q.id] === correctOpt?.id) {
          score += q.points;
        }
      });

      const percentage = (score / 20) * 100;
      const speedBonus = Math.max(0, Math.round((300 - durationSeconds) * 0.8));
      const totalScore = score * 50 + speedBonus + 80;

      return Response.json({
        success: true,
        data: {
          score,
          maxScore: 20,
          percentage,
          passed: percentage >= 70,
          speedBonus,
          totalScore,
          speedBadge: durationSeconds < 180 ? '⚡ Lightning' : '🚀 Blazing',
          rank: 3,
        },
      } as ApiResponse);
    } catch {
      return Response.json({ success: false, error: { code: 'BAD_REQUEST', message: 'Malformed attempt data.' } }, { status: 400 });
    }
  }

  return Response.json({ success: false, error: { code: 'NOT_FOUND', message: 'Assessment route not found.' } }, { status: 404 });
}
