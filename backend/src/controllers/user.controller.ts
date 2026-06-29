import { Request, Response } from 'express'
import {
  changePasswordService,
  deleteUserService,
  forgetPassword,
  loginService,
  signUpService,
  updateProfileService,
} from '../service/user.service'
import {
  BusinessError,
  sendError,
  sendSuccess,
} from '../utils/custorm.response'
import { SYSTEM, USER } from '../utils/message'

export const signUpController = async (req: Request, res: Response) => {
  try {
    await signUpService(req.body)
    return sendSuccess(res, USER.SUCCESS.CREATED)
  } catch (error: unknown) {
    if (error instanceof BusinessError) {
      return sendError(res, error)
    }
    return sendSuccess(res, SYSTEM.INTERNAL_ERROR)
  }
}

export const loginController = async (req: Request, res: Response) => {
  try {
    const result = await loginService(req.body)
    res.cookie('token', result?.token as string, {
      httpOnly: true,
      secure: false,
      sameSite: 'strict',
      maxAge: 24 * 60 * 60 * 1000,
    })

    return sendSuccess(res, USER.SUCCESS.LOGIN, result?.user)
  } catch (error: unknown) {
    console.log(error)
    if (error instanceof BusinessError) {
      return sendError(res, error)
    }
    return sendSuccess(res, SYSTEM.INTERNAL_ERROR)
  }
}

export const updateProfileController = async (req: Request, res: Response) => {
  try {
    const updatedUser = await updateProfileService(req.body)
    if (req.body.password) {
      res.clearCookie('token', {
        httpOnly: true,
        secure: false,
        sameSite: 'strict',
      })
    }
    return sendSuccess(res, USER.SUCCESS.UPDATED, updatedUser)
  } catch (error) {
    if (error instanceof BusinessError) {
      return sendError(res, error)
    }
    return sendSuccess(res, SYSTEM.INTERNAL_ERROR)
  }
}

export const deleteUserController = async (req: Request, res: Response) => {
  try {
    const deletedUser = await deleteUserService(req.params.id as string)
    return sendSuccess(res, USER.SUCCESS.DELETED, deletedUser)
  } catch (error) {
    if (error instanceof BusinessError) {
      return sendError(res, error)
    }
    return sendSuccess(res, SYSTEM.INTERNAL_ERROR)
  }
}

export const logoutController = async (req: Request, res: Response) => {
  try {
    res.clearCookie('token', {
      httpOnly: true,
      secure: false,
      sameSite: 'strict',
    })
    return sendSuccess(res, USER.SUCCESS.LOGOUT)
  } catch (error) {
    if (error instanceof BusinessError) {
      return sendError(res, error)
    }
    return sendSuccess(res, SYSTEM.INTERNAL_ERROR)
  }
}

export const forgetPasswordController = async (req: Request, res: Response) => {
  const token = await forgetPassword(req.body)
  res.cookie(token as string, {
    httpOnly: true,
    secure: false,
    sameSite: 'strict',
    maxAge: 5 * 60 * 1000,
  })
  return res.status(200).json({ success: true, msg: 'allow to forget pass' })
}

export const changePasswordController = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body
    const changed = changePasswordService(email, password)
    return res.status(200).json({ success: true, msg: 'password is changed' })
  } catch (error) {
    if (error instanceof BusinessError) {
      return sendError(res, error)
    }
    return sendSuccess(res, SYSTEM.INTERNAL_ERROR)
  }
}
