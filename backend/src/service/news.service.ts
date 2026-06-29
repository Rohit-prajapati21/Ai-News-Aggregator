import { getNews, summarizeArticle } from '../helper/news.helper'
import axios from 'axios'
import { JSDOM } from 'jsdom'
import { Readability } from '@mozilla/readability'
import { NewsDocument, NewsModel } from '../models/news.schema'
import { newsSources, newsSourcesCategorize } from '../utils/newsurl'
import { throwError } from '../utils/custorm.response'
import { NEWS } from '../utils/message'

export const getAllNewsData = async () => {
  try {
    let loadnewsFromRssFeed: any = []
    // load news from rss feed
    for (let item of newsSources) {
      const result = await getNews(item.feed, item.name)
      loadnewsFromRssFeed = [...loadnewsFromRssFeed, ...result]
    }
    const date = new Date().toUTCString().split(' ').slice(0, 4).join(' ')
    // get newsdata from db to check duplication
    const newsDataFromDB = await NewsModel.find({ date })
    if (newsDataFromDB.length === 0) {
      await NewsModel.insertMany(loadnewsFromRssFeed)
    } else {
      // insert new data on checking duplication
      const newNewsData: any = []
      for (let newsData of loadnewsFromRssFeed) {
        let isExist = false
        for (let dbData of newsDataFromDB) {
          if (newsData.link === dbData.link) {
            isExist = true
            break
          }
        }
        if (!isExist) {
          newNewsData.push(newsData)
        }
      }
      if (newNewsData.length > 0) {
        await NewsModel.insertMany(newNewsData)
      }
    }
  } catch (error) {
    console.log(error)
    throw new Error('failed to get news data')
  }
}

export const generateArticle = async (url: string) => {
  try {
    // get single news from db on seaching link
    const news = await NewsModel.findOne({ link: url })
    if (news?.content != '') {
      return news
    }

    // get an article from link
    const { data } = await axios.get(url)
    const dom = new JSDOM(data, { url })
    const article = new Readability(dom.window.document).parse()

    news.content = article?.content as string
    return await news.save() // update db
  } catch (error) {
    console.log(error)
    throwError(NEWS.ERROR.ARTICLE_NOT_FOUND)
  }
}

export const generateSummary = async (link: string) => {
  try {
    // get news from db
    const news = await NewsModel.findOne({ link })

    if (news?.summary.length != 0) {
      return news?.summary // it already has summary
    }
    // get summary using article content
    if (news?.content != '') {
      const summary = await summarizeArticle(news?.content)
      news.summary = summary
      await news.save()
    }
    return news.summary
  } catch (error) {
    console.log(error)
    throwError(NEWS.ERROR.SUMMARY_NOT_FOUND)
  }
}

export const getNewsForCategory = async (category: string) => {
  try {
    // get category of news
    let categorizeNews: any = []
    const date = new Date().toUTCString().split(' ').slice(0, 4).join(' ')
    for (let item of newsSourcesCategorize) {
      if (item.category === category) {
        const newsForCategory = await getNews(item.feed, item.source)
        categorizeNews = [...categorizeNews, ...newsForCategory]
      }
    }
    categorizeNews = categorizeNews.filter(
      (item: any) => item.pubDate.split(' ').slice(0, 4).join(' ') == date
    )
    let newsFromDB = await NewsModel.find({ date })
    const uniqueNews = []
    for (let newsA of categorizeNews) {
      let isExist = false
      for (let newsB of newsFromDB) {
        if (newsA.link == newsB.link) {
          isExist = true
          break
        }
      }
      if (!isExist) {
        uniqueNews.push(newsA)
      }
    }
    if (uniqueNews.length != 0) {
      await NewsModel.insertMany(uniqueNews)
    }
    return categorizeNews
  } catch (error) {
    throwError(NEWS.ERROR.CATEGORY_NOT_FOUND)
  }
}

export const getAllNewsFromDB = async (source: string) => {
  // get news from db on current date and surce
  try {
    const date = new Date().toUTCString().split(' ').slice(0, 4).join(' ')
    return await NewsModel.find({ date, source })
  } catch (error) {
    console.log(error)
    throwError(NEWS.ERROR.NEWS_NOT_FOUND)
  }
}

export const likenewsService = async (userId: string, id: string) => {
  try {
    const news: NewsDocument | null = await NewsModel.findById(id)

    if (news?.likedBy.includes(userId)) {
      if (news.like >= 1) {
        news.like -= 1
        news.likedBy = news.likedBy.filter((item) => item != userId)

        return await news.save()
      }
    } else {
      if (news) {
        news.like += 1
        news.likedBy.push(userId)

        return await news.save()
      }
    }
  } catch (error) {
    console.log(error)
    throwError(NEWS.ERROR.LIKE_FAILED)
  }
}

export const trendingNewsService = async () => {
  try {
    const news = await NewsModel.find({}).sort({ like: -1 })
    const trendingNews = news.slice(0, 7)

    return trendingNews
  } catch (error) {
    throwError(NEWS.ERROR.FETCH_FAILED)
  }
}
