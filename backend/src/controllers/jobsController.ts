import { Request, Response, NextFunction } from 'express'
import { jobsStore } from '../store/jobsStore'
import type { AppError } from '../middleware/errorHandler'

function notFound(id: string): AppError {
  const err: AppError = new Error(`Job ${id} not found`)
  err.statusCode = 404
  return err
}

export const jobsController = {
  getAll(req: Request, res: Response) {
    res.json({ data: jobsStore.findAll() })
  },

  getById(req: Request, res: Response, next: NextFunction) {
    const job = jobsStore.findById(req.params.id)
    if (!job) return next(notFound(req.params.id))
    res.json({ data: job })
  },

  create(req: Request, res: Response, next: NextFunction) {
    const { title, company, location, status, appliedAt, notes, url } = req.body

    if (!title || !company || !location || !status) {
      const err: AppError = new Error('title, company, location, and status are required')
      err.statusCode = 400
      return next(err)
    }

    const job = jobsStore.create({ title, company, location, status, appliedAt, notes, url })
    res.status(201).json({ data: job })
  },

  update(req: Request, res: Response, next: NextFunction) {
    const updated = jobsStore.update(req.params.id, req.body)
    if (!updated) return next(notFound(req.params.id))
    res.json({ data: updated })
  },

  delete(req: Request, res: Response, next: NextFunction) {
    const deleted = jobsStore.delete(req.params.id)
    if (!deleted) return next(notFound(req.params.id))
    res.status(204).send()
  },
}
