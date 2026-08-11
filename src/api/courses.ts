import { apiClient } from './client';

export interface Course {
  id: string;
  title: string;
  slug: string;
  code: string;
  description: string;
  shortDescription: string;
  thumbnail: string;
  category: string;
  difficulty: string;
  duration: string;
  status: string;
  enrolledStudentsCount: number;
  totalLessons: number;
  modules?: CourseModule[];
}

export interface CourseModule {
  id: string;
  title: string;
  description: string;
  position: number;
  lessons: {
    id: string;
    title: string;
    slug: string;
    contentType: string;
    duration: string;
    position: number;
    completed: boolean;
  }[];
}

export const coursesApi = {
  getCourses: async () => {
    return apiClient.get<{ courses: Course[] }>('/api/courses');
  },

  getCourseDetail: async (idOrSlug: string) => {
    return apiClient.get<{ course: Course }>(`/api/courses/${idOrSlug}`);
  },

  getLessonDetail: async (lessonId: string) => {
    return apiClient.get<{ lesson: any }>(`/api/lessons/${lessonId}`);
  },
};
