import { Response } from 'express'

export class BusinessError extends Error {
  public statusCode: number
  public code: string

  constructor(message: string, statusCode: number, code: string) {
    super(message)

    this.statusCode = statusCode
    this.code = code
    Object.setPrototypeOf(this, BusinessError.prototype)
  }
}

export const sendSuccess = <T>(
  res: Response,
  response: {
    code: string
    message: string
    statusCode: number
  },
  data?: T
) => {
  return res.status(response.statusCode).json({
    statusCode: response.statusCode,
    code: response.code,
    message: response.message,
    data,
  })
}

export const throwError = (response: {
  code: string
  statusCode: number
  message: string
}): never => {
  throw new BusinessError(response.message, response.statusCode, response.code)
}

export function assertExists<T>(
  value: T | null | undefined,
  error: { code: string; statusCode: number; message: string }
): asserts value is T {
  if (value == null) {
    throw new BusinessError(error.message, error.statusCode, error.code)
  }
}

export const sendError = <T>(
  res: Response,
  error: {
    code: string
    message: string
    statusCode: number
  }
) => {
  return res.status(error.statusCode).json({
    statusCode: error.statusCode,
    code: error.code,
    message: error.message,
  })
}
