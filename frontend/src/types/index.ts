export interface Job {
  id: string
  title: string
  company: string
  location: string
  status: JobStatus
  appliedAt?: string
  notes?: string
  url?: string
  createdAt: string
  updatedAt: string
}

export type JobStatus =
  | 'wishlist'
  | 'applied'
  | 'interviewing'
  | 'offer'
  | 'rejected'
  | 'ghosted'

export interface ApiResponse<T> {
  data: T
  message?: string
}

export interface ApiError {
  message: string
  code?: string
}
