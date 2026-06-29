import express from 'express'
import newsRouter from './routes/news.route'
import cors from 'cors'
import appRouter from './routes/index.route'
import cookieParser from 'cookie-parser'
const app = express()
app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  })
)
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())
app.use('/api', appRouter)
export default app
