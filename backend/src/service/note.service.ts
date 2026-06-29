import mongoose from 'mongoose'
import { NewsObjInterface } from '../interface/news.interface'
import { notesModel } from '../models/notes.schema'
import { throwError } from '../utils/custorm.response'
import { NOTES } from '../utils/message'

export const createNotesService = async (notesBody: NewsObjInterface) => {
  try {
    console.log(notesBody, '.....')
    return await notesModel.create(notesBody)
  } catch (error) {
    console.log(error)
    throwError(NOTES.ERROR.CREATE_FAILED)
  }
}

export const deleteNotesService = async (id: string) => {
  try {
    return await notesModel.findByIdAndDelete(id)
  } catch (error) {
    console.log(error)
    throwError(NOTES.ERROR.DELETE_FAILED)
  }
}

export const getAllNotesService = async (userId: string) => {
  try {
    return await notesModel.find({ userId })
  } catch (error) {
    console.log(error)
    throwError(NOTES.ERROR.NOT_FOUND)
  }
}
