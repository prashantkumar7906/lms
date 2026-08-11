import { apiClient } from './client';

export interface LoginResponse {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: 'student' | 'admin';
    studentId?: string;
    department?: string;
    semester?: number;
    avatarUrl?: string;
    status?: string;
  };
}

export const authApi = {
  login: async (email: string, password: string): Promise<LoginResponse> => {
    return apiClient.post<LoginResponse>('/api/auth/login', { email, password });
  },

  getCurrentUser: async () => {
    return apiClient.get<{ user: LoginResponse['user'] }>('/api/auth/me');
  },

  logout: async () => {
    return apiClient.post<{ message: string }>('/api/auth/logout');
  },
};
