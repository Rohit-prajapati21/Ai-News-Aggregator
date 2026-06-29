import mongoose from 'mongoose'
import { NewsObjInterface } from '../interface/news.interface'

export type NotesDocument = mongoose.HydratedDocument<NewsObjInterface>

const notesSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      default: '',
    },
    content: {
      type: String,
      default: '',
    },
    pubDate: {
      type: String,
      requiredd: true,
    },
    link: {
      type: String,
      required: true,
    },
    source: {
      type: String,
      required: true,
    },
    summary: {
      type: [String],
      default: [],
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  { timestamps: true }
)

export const notesModel = mongoose.model<NotesDocument>('Note', notesSchema)
