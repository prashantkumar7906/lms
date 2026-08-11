import { apiClient } from './client';

export const assignmentsApi = {
  getAssignments: async () => {
    return apiClient.get<{ assignments: any[] }>('/api/assignments');
  },

  submitAssignment: async (data: { assignmentId: string; submissionText?: string; fileUrl?: string }) => {
    return apiClient.post<{ message: string; submissionId: string; submittedAt: string }>('/api/assignments/submit', data);
  },

  getAdminGradingQueue: async () => {
    return apiClient.get<{ queue: any[] }>('/api/admin/assignments');
  },

  gradeSubmission: async (data: { submissionId: string; score: number; feedback: string }) => {
    return apiClient.post<{ message: string }>('/api/admin/assignments/grade', data);
  },
};
