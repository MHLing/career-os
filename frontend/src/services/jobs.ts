import api from './api'
import type { Job, ApiResponse } from '@/types'

export const jobsService = {
  getAll: () => api.get<ApiResponse<Job[]>>('/jobs').then((r) => r.data.data),

  getById: (id: string) =>
    api.get<ApiResponse<Job>>(`/jobs/${id}`).then((r) => r.data.data),

  create: (payload: Omit<Job, 'id' | 'createdAt' | 'updatedAt'>) =>
    api.post<ApiResponse<Job>>('/jobs', payload).then((r) => r.data.data),

  update: (id: string, payload: Partial<Job>) =>
    api.put<ApiResponse<Job>>(`/jobs/${id}`, payload).then((r) => r.data.data),

  delete: (id: string) => api.delete(`/jobs/${id}`),
}
