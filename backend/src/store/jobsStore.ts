import { v4 as uuidv4 } from 'uuid'
import type { Job, JobStatus } from '../types'

// In-memory store — replace with DB later
const jobs: Map<string, Job> = new Map()

export const jobsStore = {
  findAll(): Job[] {
    return Array.from(jobs.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
  },

  findById(id: string): Job | undefined {
    return jobs.get(id)
  },

  create(payload: {
    title: string
    company: string
    location: string
    status: JobStatus
    appliedAt?: string
    notes?: string
    url?: string
  }): Job {
    const now = new Date().toISOString()
    const job: Job = {
      id: uuidv4(),
      ...payload,
      createdAt: now,
      updatedAt: now,
    }
    jobs.set(job.id, job)
    return job
  },

  update(id: string, payload: Partial<Omit<Job, 'id' | 'createdAt'>>): Job | undefined {
    const existing = jobs.get(id)
    if (!existing) return undefined

    const updated: Job = {
      ...existing,
      ...payload,
      id,
      createdAt: existing.createdAt,
      updatedAt: new Date().toISOString(),
    }
    jobs.set(id, updated)
    return updated
  },

  delete(id: string): boolean {
    return jobs.delete(id)
  },
}
