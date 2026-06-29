import express from 'express'
import {
  createNotesController,
  deleteNotesController,
  getAllNotesController,
} from '../controllers/notes.controller'

const router = express()
router.get('/:userId', getAllNotesController)
router.post('/', createNotesController)
router.delete('/:id', deleteNotesController)

export default router
