import { apiClient } from './client';

export const assessmentsApi = {
  getAssessments: async () => {
    return apiClient.get<{ assessments: any[] }>('/api/assessments');
  },

  getQuestions: async (assessmentId: string) => {
    return apiClient.get<{ questions: any[] }>(`/api/assessments/${assessmentId}/questions`);
  },

  submitAttempt: async (assessmentId: string, data: { answers: Record<string, string>; durationSeconds: number }) => {
    return apiClient.post<any>(`/api/assessments/${assessmentId}/attempt`, data);
  },

  getLeaderboard: async (assessmentId: string) => {
    return apiClient.get<{ title: string; course: string; totalParticipants: number; entries: any[] }>(`/api/assessments/${assessmentId}/leaderboard`);
  },
};
