// ── Mock Student Analytics & Admin Data ─────────────────────────────

// Performance over time (chart data)
export const PERFORMANCE_OVER_TIME = [
  { month: 'Mar', score: 62, avg: 58 },
  { month: 'Apr', score: 68, avg: 62 },
  { month: 'May', score: 74, avg: 64 },
  { month: 'Jun', score: 71, avg: 66 },
  { month: 'Jul', score: 79, avg: 67 },
  { month: 'Aug', score: 84, avg: 68 },
];

// Subject performance
export const SUBJECT_PERFORMANCE = [
  { subject: 'Python Fundamentals', score: 91, course: 'Python Programming' },
  { subject: 'Functions & OOP',     score: 88, course: 'Python Programming' },
  { subject: 'OOP Principles',      score: 76, course: 'OOP' },
  { subject: 'Trees & Graphs',      score: 76, course: 'Data Structures' },
  { subject: 'SQL & Normalization', score: 79, course: 'DBMS' },
  { subject: 'Recursion',           score: 51, course: 'Data Structures' },
];

// Course progress
export const COURSE_PROGRESS = [
  { course: 'Python Programming',    progress: 72, status: 'active' },
  { course: 'Data Structures',       progress: 70, status: 'active' },
  { course: 'OOP',                   progress: 75, status: 'active' },
  { course: 'DBMS',                  progress: 73, status: 'active' },
  { course: 'Web Development',       progress: 33, status: 'active' },
  { course: 'Computer Networks',     progress: 100, status: 'completed' },
];

// Upcoming activities
export const UPCOMING_ACTIVITIES = [
  { id: 1, title: 'Functional Calculator', course: 'Python Programming', type: 'assignment', dueDate: '2026-08-11', daysLeft: 1, color: '#3b82f6' },
  { id: 2, title: 'Control Structures Quiz', course: 'Python Programming', type: 'assessment', dueDate: '2026-08-14', daysLeft: 4, color: '#7b61ff' },
  { id: 3, title: 'BST Implementation', course: 'Data Structures', type: 'assignment', dueDate: '2026-08-14', daysLeft: 4, color: '#7b61ff' },
  { id: 4, title: 'SQL & Normalization Test', course: 'DBMS', type: 'assessment', dueDate: '2026-08-18', daysLeft: 8, color: '#39a841' },
  { id: 5, title: 'Responsive Landing Page', course: 'Web Development', type: 'assignment', dueDate: '2026-08-20', daysLeft: 10, color: '#39a841' },
];

// Certificates
export const CERTIFICATES = [
  {
    id: 'cert-001',
    course: 'Computer Networks',
    courseCode: 'MCA306',
    issueDate: '2026-08-02',
    grade: 'A',
    score: 92,
    locked: false,
  },
  {
    id: 'cert-002',
    course: 'Python Programming',
    courseCode: 'MCA301',
    issueDate: null,
    grade: null,
    score: null,
    locked: true,
    progress: 72,
  },
  {
    id: 'cert-003',
    course: 'Data Structures',
    courseCode: 'MCA302',
    issueDate: null,
    grade: null,
    score: null,
    locked: true,
    progress: 70,
  },
];

// Resources
export const RESOURCES = [
  { id: 'r-001', title: 'Python Cheat Sheet', course: 'Python Programming', type: 'pdf', category: 'Reference Material', size: '1.2 MB', date: '2026-07-15' },
  { id: 'r-002', title: 'Functions & Decorators Notes', course: 'Python Programming', type: 'pdf', category: 'Lecture Notes', size: '856 KB', date: '2026-07-28' },
  { id: 'r-003', title: 'BST Lecture Slides', course: 'Data Structures', type: 'ppt', category: 'Presentations', size: '4.3 MB', date: '2026-08-01' },
  { id: 'r-004', title: 'Sorting Algorithms Visualization', course: 'Data Structures', type: 'mp4', category: 'Videos', size: '128 MB', date: '2026-08-03' },
  { id: 'r-005', title: 'Design Patterns Reference', course: 'OOP', type: 'pdf', category: 'Reference Material', size: '2.1 MB', date: '2026-07-22' },
  { id: 'r-006', title: 'SQL Practice Problems', course: 'DBMS', type: 'pdf', category: 'Assignments', size: '512 KB', date: '2026-07-30' },
  { id: 'r-007', title: 'Normalization Worksheet', course: 'DBMS', type: 'docx', category: 'Assignments', size: '234 KB', date: '2026-08-05' },
  { id: 'r-008', title: 'CSS Grid & Flexbox Guide', course: 'Web Development', type: 'pdf', category: 'Reference Material', size: '3.4 MB', date: '2026-08-06' },
  { id: 'r-009', title: 'Network Topology Samples', course: 'Computer Networks', type: 'pdf', category: 'Lecture Notes', size: '678 KB', date: '2026-07-10' },
  { id: 'r-010', title: 'Python Code Samples', course: 'Python Programming', type: 'zip', category: 'Code', size: '45 KB', date: '2026-08-08' },
];

// Notifications - student
export const STUDENT_NOTIFICATIONS = [
  { id: 'n-001', title: 'Assignment Due Tomorrow', body: 'Functional Calculator assignment is due on Aug 11. Don\'t forget to submit!', type: 'warning', read: false, date: '2026-08-10T10:00:00', course: 'Python Programming' },
  { id: 'n-002', title: 'New Resource Available', body: 'Prof. Rajesh Menon uploaded "Functions & Decorators Notes" for Python Programming.', type: 'info', read: false, date: '2026-08-10T08:30:00', course: 'Python Programming' },
  { id: 'n-003', title: 'Assessment Graded', body: 'Your OOP Principles Quiz has been graded. You scored 91%. Excellent work!', type: 'success', read: true, date: '2026-08-09T14:20:00', course: 'OOP' },
  { id: 'n-004', title: 'New Assessment Scheduled', body: 'Control Structures Quiz is scheduled for August 14. 25 questions, 35 minutes.', type: 'info', read: true, date: '2026-08-08T11:00:00', course: 'Python Programming' },
  { id: 'n-005', title: 'Assignment Graded', body: 'Design Pattern Implementation has been graded. Score: 87/100.', type: 'success', read: true, date: '2026-08-08T09:15:00', course: 'OOP' },
  { id: 'n-006', title: 'Late Submission Warning', body: 'Database Normalization Exercise is overdue. Please submit as soon as possible.', type: 'error', read: true, date: '2026-08-07T08:00:00', course: 'DBMS' },
];

// ── Admin Data ────────────────────────────────────────────────────────

export const ADMIN_STUDENTS = [
  { id: 'STU001', name: 'Prashant Kumar', program: 'MCA', semester: 3, progress: 72, performance: 84, status: 'active', courses: 6, email: 'prashant@university.edu' },
  { id: 'STU002', name: 'Aman Sharma',    program: 'MCA', semester: 3, progress: 68, performance: 79, status: 'active', courses: 6, email: 'aman@university.edu' },
  { id: 'STU003', name: 'Rahul Verma',    program: 'MCA', semester: 3, progress: 55, performance: 62, status: 'at_risk', courses: 5, email: 'rahul@university.edu' },
  { id: 'STU004', name: 'Ananya Singh',   program: 'MCA', semester: 3, progress: 81, performance: 91, status: 'active', courses: 6, email: 'ananya@university.edu' },
  { id: 'STU005', name: 'Neha Patel',     program: 'MCA', semester: 3, progress: 76, performance: 82, status: 'active', courses: 6, email: 'neha@university.edu' },
  { id: 'STU006', name: 'Arjun Mehta',    program: 'MCA', semester: 3, progress: 44, performance: 58, status: 'at_risk', courses: 4, email: 'arjun@university.edu' },
  { id: 'STU007', name: 'Divya Krishnan', program: 'MCA', semester: 3, progress: 70, performance: 77, status: 'active', courses: 6, email: 'divya@university.edu' },
  { id: 'STU008', name: 'Siddharth Joshi',program: 'MCA', semester: 3, progress: 88, performance: 93, status: 'active', courses: 6, email: 'siddharth@university.edu' },
  { id: 'STU009', name: 'Pooja Iyer',     program: 'MCA', semester: 2, progress: 62, performance: 71, status: 'active', courses: 5, email: 'pooja@university.edu' },
  { id: 'STU010', name: 'Karan Bhatia',   program: 'MCA', semester: 2, progress: 35, performance: 49, status: 'inactive', courses: 3, email: 'karan@university.edu' },
  { id: 'STU011', name: 'Sneha Rawat',    program: 'BCA', semester: 5, progress: 79, performance: 86, status: 'active', courses: 5, email: 'sneha@university.edu' },
  { id: 'STU012', name: 'Varun Mishra',   program: 'BCA', semester: 5, progress: 67, performance: 73, status: 'active', courses: 5, email: 'varun@university.edu' },
];

export const ADMIN_KPI = {
  totalStudents: 1248,
  studentGrowth: 8.4,
  activeCourses: 24,
  pendingAssessments: 86,
  avgPerformance: 76,
  performanceChange: 2.1,
  activeStudents: 1134,
  inactiveStudents: 114,
  avgSessionTime: '42 min',
  completionRate: 68,
};

export const ENGAGEMENT_CHART = [
  { week: 'Jul W1', active: 820, sessions: 1240 },
  { week: 'Jul W2', active: 890, sessions: 1380 },
  { week: 'Jul W3', active: 940, sessions: 1520 },
  { week: 'Jul W4', active: 870, sessions: 1290 },
  { week: 'Aug W1', active: 1020, sessions: 1680 },
  { week: 'Aug W2', active: 1134, sessions: 1890 },
];

export const COURSE_PERFORMANCE_CHART = [
  { course: 'Python', avg: 84, submissions: 95 },
  { course: 'DSA', avg: 76, submissions: 88 },
  { course: 'OOP', avg: 79, submissions: 92 },
  { course: 'DBMS', avg: 71, submissions: 80 },
  { course: 'Web Dev', avg: 82, submissions: 74 },
  { course: 'Networks', avg: 77, submissions: 98 },
];

export const COMPLETION_RATE_DATA = [
  { name: 'Completed', value: 68, color: '#39a841' },
  { name: 'In Progress', value: 24, color: '#3b82f6' },
  { name: 'Not Started', value: 8, color: '#1e2d42' },
];

export const SUBMISSION_DATA = [
  { name: 'Submitted', value: 74, color: '#39a841' },
  { name: 'Pending',   value: 18, color: '#f5824e' },
  { name: 'Late',      value: 8,  color: '#ef4444' },
];

export const ADMIN_NOTIFICATIONS = [
  { id: 'an-001', title: '14 Assignments Pending Review', body: 'Functional Calculator submissions from MCA Semester 3 are awaiting grading.', type: 'warning', read: false, date: '2026-08-10T09:00:00' },
  { id: 'an-002', title: '6 Students Below Performance Threshold', body: 'Students in DSA & DBMS are showing consistent below-60% performance. Intervention recommended.', type: 'error', read: false, date: '2026-08-10T08:00:00' },
  { id: 'an-003', title: 'New Batch Enrollment', body: '52 students enrolled in the new MCA Semester 1 batch starting August 15.', type: 'success', read: false, date: '2026-08-09T16:00:00' },
  { id: 'an-004', title: 'Assessment Results Published', body: 'Trees & Graphs Assessment results for DSA course are now available.', type: 'info', read: true, date: '2026-08-09T11:00:00' },
  { id: 'an-005', title: 'Course Completion Milestone', body: '98% of enrolled students have completed Computer Networks. Excellent completion rate!', type: 'success', read: true, date: '2026-08-08T14:00:00' },
];

// ── Leaderboard Data (Speed + Accuracy Engine) ─────────────────────────

export interface LeaderboardEntry {
  rank: number;
  studentId: string;
  name: string;
  program: string;
  correctAnswers: number;
  totalQuestions: number;
  accuracy: number;
  avgSpeedSeconds: number;
  speedBadge: '⚡ Lightning' | '🚀 Blazing' | '⏱️ Fast' | '🎯 Steady';
  basePoints: number;
  speedBonus: number;
  streakBonus: number;
  totalScore: number;
  completedAt: string;
  isCurrentUser?: boolean;
}

export const LEADERBOARDS: Record<string, { title: string; course: string; totalParticipants: number; entries: LeaderboardEntry[] }> = {
  'as-001': {
    title: 'Python Fundamentals Quiz',
    course: 'Python Programming (MCA301)',
    totalParticipants: 48,
    entries: [
      {
        rank: 1,
        studentId: 'STU004',
        name: 'Ananya Singh',
        program: 'MCA Sem 3',
        correctAnswers: 20,
        totalQuestions: 20,
        accuracy: 100,
        avgSpeedSeconds: 2.1,
        speedBadge: '⚡ Lightning',
        basePoints: 2000,
        speedBonus: 940,
        streakBonus: 300,
        totalScore: 3240,
        completedAt: '2026-08-09 14:15',
      },
      {
        rank: 2,
        studentId: 'STU001',
        name: 'Prashant Kumar',
        program: 'MCA Sem 3',
        correctAnswers: 19,
        totalQuestions: 20,
        accuracy: 95,
        avgSpeedSeconds: 2.4,
        speedBadge: '⚡ Lightning',
        basePoints: 1900,
        speedBonus: 820,
        streakBonus: 250,
        totalScore: 2970,
        completedAt: '2026-08-10 11:20',
        isCurrentUser: true,
      },
      {
        rank: 3,
        studentId: 'STU008',
        name: 'Siddharth Joshi',
        program: 'MCA Sem 3',
        correctAnswers: 19,
        totalQuestions: 20,
        accuracy: 95,
        avgSpeedSeconds: 3.1,
        speedBadge: '🚀 Blazing',
        basePoints: 1900,
        speedBonus: 680,
        streakBonus: 220,
        totalScore: 2800,
        completedAt: '2026-08-09 16:40',
      },
      {
        rank: 4,
        studentId: 'STU005',
        name: 'Neha Patel',
        program: 'MCA Sem 3',
        correctAnswers: 18,
        totalQuestions: 20,
        accuracy: 90,
        avgSpeedSeconds: 3.6,
        speedBadge: '⏱️ Fast',
        basePoints: 1800,
        speedBonus: 560,
        streakBonus: 180,
        totalScore: 2540,
        completedAt: '2026-08-09 18:00',
      },
      {
        rank: 5,
        studentId: 'STU002',
        name: 'Aman Sharma',
        program: 'MCA Sem 3',
        correctAnswers: 17,
        totalQuestions: 20,
        accuracy: 85,
        avgSpeedSeconds: 3.8,
        speedBadge: '⏱️ Fast',
        basePoints: 1700,
        speedBonus: 480,
        streakBonus: 150,
        totalScore: 2330,
        completedAt: '2026-08-08 19:30',
      },
      {
        rank: 6,
        studentId: 'STU007',
        name: 'Divya Krishnan',
        program: 'MCA Sem 3',
        correctAnswers: 16,
        totalQuestions: 20,
        accuracy: 80,
        avgSpeedSeconds: 4.2,
        speedBadge: '🎯 Steady',
        basePoints: 1600,
        speedBonus: 390,
        streakBonus: 120,
        totalScore: 2110,
        completedAt: '2026-08-08 20:10',
      },
      {
        rank: 7,
        studentId: 'STU011',
        name: 'Sneha Rawat',
        program: 'BCA Sem 5',
        correctAnswers: 15,
        totalQuestions: 20,
        accuracy: 75,
        avgSpeedSeconds: 4.5,
        speedBadge: '🎯 Steady',
        basePoints: 1500,
        speedBonus: 320,
        streakBonus: 90,
        totalScore: 1910,
        completedAt: '2026-08-07 15:45',
      },
      {
        rank: 8,
        studentId: 'STU003',
        name: 'Rahul Verma',
        program: 'MCA Sem 3',
        correctAnswers: 13,
        totalQuestions: 20,
        accuracy: 65,
        avgSpeedSeconds: 5.9,
        speedBadge: '🎯 Steady',
        basePoints: 1300,
        speedBonus: 180,
        streakBonus: 40,
        totalScore: 1520,
        completedAt: '2026-08-07 17:00',
      },
    ],
  },
  'global': {
    title: 'All-Time LMS Speed & Accuracy Arena',
    course: 'Cross-Disciplinary Cohorts',
    totalParticipants: 1248,
    entries: [
      {
        rank: 1,
        studentId: 'STU004',
        name: 'Ananya Singh',
        program: 'MCA Sem 3',
        correctAnswers: 192,
        totalQuestions: 200,
        accuracy: 96,
        avgSpeedSeconds: 2.2,
        speedBadge: '⚡ Lightning',
        basePoints: 19200,
        speedBonus: 8750,
        streakBonus: 2800,
        totalScore: 30750,
        completedAt: '2026-08-10',
      },
      {
        rank: 2,
        studentId: 'STU008',
        name: 'Siddharth Joshi',
        program: 'MCA Sem 3',
        correctAnswers: 186,
        totalQuestions: 200,
        accuracy: 93,
        avgSpeedSeconds: 2.5,
        speedBadge: '⚡ Lightning',
        basePoints: 18600,
        speedBonus: 8100,
        streakBonus: 2400,
        totalScore: 29100,
        completedAt: '2026-08-09',
      },
      {
        rank: 3,
        studentId: 'STU001',
        name: 'Prashant Kumar',
        program: 'MCA Sem 3',
        correctAnswers: 180,
        totalQuestions: 200,
        accuracy: 90,
        avgSpeedSeconds: 2.7,
        speedBadge: '⚡ Lightning',
        basePoints: 18000,
        speedBonus: 7600,
        streakBonus: 2150,
        totalScore: 27750,
        completedAt: '2026-08-10',
        isCurrentUser: true,
      },
      {
        rank: 4,
        studentId: 'STU011',
        name: 'Sneha Rawat',
        program: 'BCA Sem 5',
        correctAnswers: 172,
        totalQuestions: 200,
        accuracy: 86,
        avgSpeedSeconds: 3.2,
        speedBadge: '🚀 Blazing',
        basePoints: 17200,
        speedBonus: 6400,
        streakBonus: 1800,
        totalScore: 25400,
        completedAt: '2026-08-08',
      },
      {
        rank: 5,
        studentId: 'STU005',
        name: 'Neha Patel',
        program: 'MCA Sem 3',
        correctAnswers: 168,
        totalQuestions: 200,
        accuracy: 84,
        avgSpeedSeconds: 3.5,
        speedBadge: '⏱️ Fast',
        basePoints: 16800,
        speedBonus: 5900,
        streakBonus: 1600,
        totalScore: 24300,
        completedAt: '2026-08-08',
      },
    ],
  },
};

