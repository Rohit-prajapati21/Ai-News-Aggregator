import mongoose from 'mongoose'
// const dbUrl = 'mongodb://localhost:27017/ai-news'

export const dbConnection = async (url: string) => {
  await mongoose
    .connect(url)
    .then(() => {
      console.log('database is connected successfully')
    })
    .catch(() => {
      console.log('db is failed to connect')
    })
}
