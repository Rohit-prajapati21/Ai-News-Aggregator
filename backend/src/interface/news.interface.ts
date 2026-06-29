import mongoose from 'mongoose'

export interface NewsObjInterface {
  title: string
  description: string
  source: string
  link: string
  pubDate: string
  date: string
  summary: string[]
  content: string
  like: number
  likedBy: string[]
  createdAt: Date
  updatedAt: Date
  userId?: string
}
export interface NewsInterface {
  news: NewsObjInterface[]
}
