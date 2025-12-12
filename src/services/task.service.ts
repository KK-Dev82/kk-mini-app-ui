import { apiClient } from '@/lib/api-client';
import { Task } from '@/types/task';

export const taskService = {
  getMyTasks: () => apiClient.get<Task[]>('/tasks/my-tasks'),
  
  getTaskById: (id: string) => apiClient.get<Task>(`/tasks/${id}`),
  
  checkCanCheckIn: () => apiClient.get<{ canCheckIn: boolean; reason?: string }>('/tasks/can-check-in')
};
