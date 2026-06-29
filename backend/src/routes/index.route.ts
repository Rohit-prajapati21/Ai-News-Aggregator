import express from 'express'
import newsRouter from './news.route'
import notesRouter from './notes.route'
import userRouter from './user.route'
import { authentication } from '../middlewares/auth'
const router = express()

router.use('/news', authentication, newsRouter)
router.use('/notes', authentication, notesRouter)
router.use('/user', userRouter)

export default router
