import { apiClient } from './client';

export const studentsApi = {
  getStudents: async () => {
    return apiClient.get<{ students: any[] }>('/api/admin/students');
  },

  getStudentDetail: async (id: string) => {
    return apiClient.get<{ student: any }>(`/api/admin/students/${id}`);
  },

  updateStatus: async (id: string, status: string) => {
    return apiClient.put<{ message: string }>(`/api/admin/students/${id}/status`, { status });
  },
};
