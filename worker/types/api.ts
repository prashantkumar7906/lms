// ── Shared API & Domain Types ────────────────────────────────────────

export type UserRole = 'STUDENT' | 'ADMIN' | 'FACULTY' | 'SUPER_ADMIN';
export type UserStatus = 'ACTIVE' | 'INACTIVE' | 'AT_RISK';
export type CourseStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
export type ContentType = 'TEXT' | 'VIDEO' | 'CODE' | 'DOCUMENT' | 'MIXED';
export type SubmissionStatus = 'NOT_STARTED' | 'IN_PROGRESS' | 'SUBMITTED' | 'GRADED' | 'LATE';
export type NotificationType = 'ASSIGNMENT' | 'ASSESSMENT' | 'COURSE' | 'SYSTEM' | 'ACHIEVEMENT';

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
}

export interface AuthSession {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    studentId?: string;
    department?: string;
    semester?: number;
    avatarUrl?: string;
    status: UserStatus;
  };
}

export interface DynamicStudentProgress {
  overallProgress: number; // e.g. 72%
  completedLessonsCount: number;
  totalLessonsCount: number;
  activeCoursesCount: number;
  completedCoursesCount: number;
  totalLearningHours: number;
  streakDays: number;
  courseBreakdown: {
    courseId: string;
    courseTitle: string;
    courseCode: string;
    completedLessons: number;
    totalLessons: number;
    progressPercentage: number;
    status: 'ACTIVE' | 'COMPLETED' | 'NOT_STARTED';
  }[];
  subjectProficiency: {
    subject: string;
    score: number;
    course: string;
  }[];
}

export interface AdminAnalyticsOverview {
  totalStudents: number;
  activeStudents: number;
  inactiveStudents: number;
  atRiskStudents: number;
  studentGrowthPercentage: number;
  activeCoursesCount: number;
  averagePerformanceScore: number;
  averageSessionDurationMinutes: number;
  completionRatePercentage: number;
  pendingAssignmentReviews: number;
  engagementSeries: {
    week: string;
    active: number;
    sessions: number;
  }[];
  courseBenchmarks: {
    course: string;
    avgScore: number;
    submissionRate: number;
  }[];
  completionDonut: {
    name: string;
    value: number;
    color: string;
  }[];
  submissionDonut: {
    name: string;
    value: number;
    color: string;
  }[];
}
