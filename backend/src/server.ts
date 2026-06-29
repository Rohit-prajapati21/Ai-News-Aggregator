import app from './app'
import { dbConnection } from './config/db.config'
import cron from 'node-cron'
import { getAllNewsData } from './service/news.service'
import dotenv from 'dotenv'
dotenv.config()
const PORT = process.env.PORT || 5000
const MONGODB_URL = process.env.MONGODB_URL as string

dbConnection(MONGODB_URL)
cron.schedule('0 * * * *', async () => {
  try {
    await getAllNewsData()
    console.log('cron job is running')
  } catch (error) {
    console.log(error)
  }
})
app.listen(PORT, () => {
  console.log('server is running on 8080')
})
