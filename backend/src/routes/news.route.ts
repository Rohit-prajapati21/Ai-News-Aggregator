import express from 'express'
import {
  articleController,
  categoryController,
  likeNewsController,
  newsController,
  summaryController,
  trendingNewsController,
} from '../controllers/news.controller'
import {} from '../controllers/notes.controller'
const router = express.Router()

router.get('/article', articleController)
router.get('/summary', summaryController)
router.get('/trending', trendingNewsController)
router.get('/category/:id', categoryController)
router.get('/:source', newsController)
router.post('/like', likeNewsController)

export default router
