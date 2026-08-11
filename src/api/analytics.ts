import { apiClient } from './client';

export const analyticsApi = {
  getOverview: async () => {
    return apiClient.get<any>('/api/admin/analytics/overview');
  },
};

export const notificationsApi = {
  getNotifications: async () => {
    return apiClient.get<{ notifications: any[] }>('/api/notifications');
  },

  markAsRead: async (id: string) => {
    return apiClient.put<{ message: string }>(`/api/notifications/${id}/read`);
  },

  broadcastAnnouncement: async (data: { title: string; message: string; type: string }) => {
    return apiClient.post<{ message: string }>('/api/admin/notifications/broadcast', data);
  },
};
