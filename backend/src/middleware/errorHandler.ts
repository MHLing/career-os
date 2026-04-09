import { Request, Response, NextFunction } from 'express'

export interface AppError extends Error {
  statusCode?: number
}

export function errorHandler(
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  const statusCode = err.statusCode ?? 500
  const message = err.message || 'Internal Server Error'

  res.status(statusCode).json({ message })
}

export function notFound(req: Request, _res: Response, next: NextFunction) {
  const err: AppError = new Error(`Not found: ${req.originalUrl}`)
  err.statusCode = 404
  next(err)
}
