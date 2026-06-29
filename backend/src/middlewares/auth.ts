import cookieparser from 'cookie-parser'
import { Response, Request, NextFunction } from 'express'
import { sendError } from '../utils/custorm.response'
import { USER } from '../utils/message'
import { TokenUser, validToken } from '../helper/token.helper'

export const authentication = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const token = req.cookies.token
  console.log(token)
  if (!token) {
    return sendError(res, USER.ERROR.UNAUTHORIZED)
  }
  const decodedToken = validToken(token) as TokenUser
  if (!decodedToken) {
    return sendError(res, USER.ERROR.INVALID_CREDENTIALS)
  }
  ;(req as any).user = decodedToken
  next()
}
