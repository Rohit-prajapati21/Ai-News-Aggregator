import mongoose from 'mongoose'
import { NewsObjInterface } from '../interface/news.interface'

export type NewsDocument = mongoose.HydratedDocument<NewsObjInterface>

const NewsSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      trim: true,
      required: true,
    },
    description: {
      type: String,
      default: '',
    },
    source: {
      type: String,
      required: true,
    },
    link: {
      type: String,
      required: true,
    },
    pubDate: {
      type: String,
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
    summary: {
      type: [String],
      default: [],
    },
    content: {
      type: String,
      default: '',
    },
    like: {
      type: Number,
      default: 0,
    },
    likedBy: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
)

export const NewsModel = mongoose.model<NewsDocument>('News', NewsSchema)
