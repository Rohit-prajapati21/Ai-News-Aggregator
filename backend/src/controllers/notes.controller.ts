import { Request, Response } from 'express'
import {
  createNotesService,
  deleteNotesService,
  getAllNotesService,
} from '../service/note.service'
import {
  BusinessError,
  sendError,
  sendSuccess,
} from '../utils/custorm.response'
import { NOTES, SYSTEM } from '../utils/message'

export const createNotesController = async (req: Request, res: Response) => {
  try {
    req.body.userId = (req as any).user.userId

    const createdNotes = await createNotesService(req.body)
    return sendSuccess(res, NOTES.SUCCESS.CREATED, createdNotes)
  } catch (error: unknown) {
    if (error instanceof BusinessError) {
      return sendError(res, error)
    }
    return sendError(res, SYSTEM.INTERNAL_ERROR)
  }
}

export const deleteNotesController = async (req: Request, res: Response) => {
  try {
    const deletedNotes = await deleteNotesService(req.params.id as string)
    return sendSuccess(res, NOTES.SUCCESS.DELETED, deletedNotes)
  } catch (error: unknown) {
    if (error instanceof BusinessError) {
      return sendError(res, error)
    }
    return sendError(res, SYSTEM.INTERNAL_ERROR)
  }
}

export const getAllNotesController = async (req: Request, res: Response) => {
  try {
    const userId = req.params.userId as string
    const allNotes = await getAllNotesService(userId)
    return sendSuccess(res, NOTES.SUCCESS.FETCHED, allNotes)
  } catch (error: unknown) {
    if (error instanceof BusinessError) {
      return sendError(res, error)
    }
    return sendError(res, SYSTEM.INTERNAL_ERROR)
  }
}
