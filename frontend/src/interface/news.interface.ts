export interface NewsInterface {
  _id?: string
  title: string
  description: string
  summary: string[]
  content: string
  link: string
  source: string
  date: string
  pubDate: string
  createdAt?: string
  updatedAt?: string
  __v?: number
  like: string
}
export interface ApiResponse {
  code: string
  message: string
  statusCode: number
  data?: NewsInterface[] | NewsInterface | string[]
}

export interface InitialStateInterface {
  newsData: NewsInterface[]
  searchNews: NewsInterface[]
  trendingNews: NewsInterface[]
  loading: boolean
  likeloading: boolean
  error: string | null
  article: NewsInterface
}

export interface LikeInterface {
  userId: string
  newsId: string
}
