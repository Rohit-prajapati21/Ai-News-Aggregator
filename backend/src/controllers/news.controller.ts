import { Request, Response } from 'express'
import {
  generateArticle,
  generateSummary,
  getAllNewsFromDB,
  getNewsForCategory,
  likenewsService,
  trendingNewsService,
} from '../service/news.service'
import {
  BusinessError,
  sendError,
  sendSuccess,
} from '../utils/custorm.response'
import { NEWS, SYSTEM } from '../utils/message'

export const newsController = async (req: Request, res: Response) => {
  try {
    console.log('news gett')
    const source = req.params.source as string
    const gotAllNewsData = await getAllNewsFromDB(source)
    return sendSuccess(res, NEWS.SUCCESS.NEWS, gotAllNewsData)
  } catch (error: unknown) {
    if (error instanceof BusinessError) {
      return sendError(res, error)
    }
    return sendError(res, SYSTEM.INTERNAL_ERROR)
  }
}

export const articleController = async (req: Request, res: Response) => {
  try {
    const newsLink = req.query.link as string
    const newsWithArticle = await generateArticle(newsLink)
    return sendSuccess(res, NEWS.SUCCESS.ARTICLE_FETCHED, newsWithArticle)
  } catch (error: unknown) {
    if (error instanceof BusinessError) {
      return sendError(res, error)
    }
    return sendError(res, SYSTEM.INTERNAL_ERROR)
  }
}
export const summaryController = async (req: Request, res: Response) => {
  try {
    const link = req.query.link
    const summary = await generateSummary(link as string)

    return sendSuccess(res, NEWS.SUCCESS.SUMMARY_FETCHED, summary)
  } catch (error: unknown) {
    if (error instanceof BusinessError) {
      return sendError(res, error)
    }
    return sendError(res, SYSTEM.INTERNAL_ERROR)
  }
}
export const categoryController = async (req: Request, res: Response) => {
  try {
    const category = req.params.id as string
    const categorizedNews = await getNewsForCategory(category)
    return sendSuccess(res, NEWS.SUCCESS.CATEGORY_FETCHED, categorizedNews)
  } catch (error: unknown) {
    if (error instanceof BusinessError) {
      return sendError(res, error)
    }
    return sendError(res, SYSTEM.INTERNAL_ERROR)
  }
}

export const likeNewsController = async (req: Request, res: Response) => {
  try {
    const { userId, newsId } = req.body
    console.log(req.body)
    const likedNews = await likenewsService(userId as string, newsId as string)
    return sendSuccess(res, NEWS.SUCCESS.LIKE, likedNews?.like)
  } catch (error: unknown) {
    if (error instanceof BusinessError) {
      return sendError(res, error)
    }
    return sendError(res, SYSTEM.INTERNAL_ERROR)
  }
}

export const trendingNewsController = async (req: Request, res: Response) => {
  try {
    const trendingNews = await trendingNewsService()
    return sendSuccess(res, NEWS.SUCCESS.TRENDING_NEWS, trendingNews)
  } catch (error: unknown) {
    if (error instanceof BusinessError) {
      return sendError(res, error)
    }
    return sendError(res, SYSTEM.INTERNAL_ERROR)
  }
}
