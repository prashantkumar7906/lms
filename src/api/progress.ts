import { apiClient } from './client';

export interface DynamicProgressData {
  overallProgress: number;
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

export const progressApi = {
  getStudentProgress: async () => {
    return apiClient.get<DynamicProgressData>('/api/student/progress');
  },

  markLessonComplete: async (lessonId: string) => {
    return apiClient.post<{ message: string; updatedProgressPercentage: number }>('/api/student/progress/lesson', { lessonId });
  },
};
