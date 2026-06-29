import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'
import type {
  ApiResponse,
  InitialStateInterface,
  LikeInterface,
  NewsInterface,
} from '../../interface/news.interface'

const Base_Url = 'http://localhost:8080/api/news'

export const getNews = createAsyncThunk<
  ApiResponse,
  string,
  { rejectValue: string }
>('news/featch', async (source, { rejectWithValue }) => {
  try {
    console.log('call')
    const url = `${Base_Url}/${encodeURIComponent(source)}`
    const response = await axios.get(url, { withCredentials: true })
    return response.data
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return rejectWithValue(error.response?.data?.message || 'server error')
    }
    return rejectWithValue('something went wrong')
  }
})

export const getArticle = createAsyncThunk<
  ApiResponse,
  string,
  { rejectValue: string }
>('article/featch', async (link: string, { rejectWithValue }) => {
  try {
    const url = `${Base_Url}/article?link=${link}`
    const response = await axios.get(url, { withCredentials: true })
    return response.data
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return rejectWithValue(error.response?.data?.message || 'server error')
    }
    return rejectWithValue('something went wrong')
  }
})

export const getSummary = createAsyncThunk<
  ApiResponse,
  string,
  { rejectValue: string }
>('summary/featch', async (link, { rejectWithValue }) => {
  try {
    const url = `${Base_Url}/summary?link=${link}`
    const response = await axios.get(url, { withCredentials: true })
    return response.data
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return rejectWithValue(error.response?.data?.message || 'server error')
    }
    return rejectWithValue('something went wrong')
  }
})

export const categorizeNews = createAsyncThunk<
  ApiResponse,
  string,
  { rejectValue: string }
>('categorizeNews/featch', async (categoryName, { rejectWithValue }) => {
  try {
    const url = `${Base_Url}/category/${categoryName}`
    const response = await axios.get(url, { withCredentials: true })
    return response.data
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return rejectWithValue(error.response?.data?.message || 'server error')
    }
    return rejectWithValue('something went wrong')
  }
})

export const likeAPiCall = createAsyncThunk<
  ApiResponse,
  LikeInterface,
  { rejectValue: string }
>('like', async (likedata, { rejectWithValue }) => {
  try {
    const url = Base_Url + '/like'
    const response = await axios.post(url, likedata, { withCredentials: true })
    return response.data
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return rejectWithValue(error.response?.data?.message || 'server error')
    }
    return rejectWithValue('something went wrong')
  }
})

export const trendingnewsApiCall = createAsyncThunk<
  ApiResponse,
  void,
  { rejectValue: string }
>('trending', async (_, { rejectWithValue }) => {
  try {
    const url = Base_Url + '/trending'
    const response = await axios.get(url, { withCredentials: true })
    return response.data
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return rejectWithValue(error.response?.data?.message || 'server error')
    }
    return rejectWithValue('something went wrong')
  }
})

const initialState: InitialStateInterface = {
  newsData: [],
  searchNews: [],
  loading: false,
  error: null,
  likeloading: false,
  trendingNews: [],
  article: {
    title: '',
    description: '',
    summary: [],
    content: '',
    link: '',
    source: '',
    date: '',
    pubDate: '',
    like: '',
  },
}

const newsSlice = createSlice({
  name: 'news',
  initialState,
  reducers: {
    showCureentNotesData: (state, action) => {
      state.article.link = action.payload.link
      state.article.title = action.payload.title
      state.article.description = action.payload.description
      state.article.content = action.payload.content
      state.article.source = action.payload.source
      state.article.date = action.payload.date
      state.article.pubDate = action.payload.PubDate
      state.article.summary = action.payload.summary
      state.article.like = action.payload.like
    },

    searchNews: (state, action) => {
      const searchWords = action.payload.toLowerCase().split(' ')
      if (action.payload) {
        state.searchNews = state.newsData.filter((item) =>
          searchWords.some((word: string) =>
            item.title.toLowerCase().includes(word)
          )
        )
      } else {
        state.searchNews = []
      }
      console.log(state.searchNews.length)
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getNews.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(getNews.fulfilled, (state, action) => {
        state.loading = false
        state.newsData = action.payload.data as NewsInterface[]
        console.log(action.payload, 'get news')
      })
      .addCase(getNews.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // get article
      .addCase(getArticle.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(getArticle.fulfilled, (state, action) => {
        state.loading = false
        state.article = action.payload.data as NewsInterface
      })

      .addCase(getArticle.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // generate summary of an article
      .addCase(getSummary.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(getSummary.fulfilled, (state, action) => {
        state.loading = false
        state.article.summary = action.payload.data as string[]
        console.log(action.payload)
      })

      .addCase(getSummary.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // categorizeNews
      .addCase(categorizeNews.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(categorizeNews.fulfilled, (state, action) => {
        state.loading = false
        // state.article.summary = action.payload.data as string[]
        state.newsData = action.payload.data as NewsInterface[]
        console.log(action.payload)
      })

      .addCase(categorizeNews.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // like functionality
      .addCase(likeAPiCall.pending, (state) => {
        state.likeloading = true
        state.error = null
      })
      .addCase(likeAPiCall.fulfilled, (state, action) => {
        state.likeloading = false
        const data = action.payload.data?.toString()
        state.article.like = data as string
        console.log(action.payload)
      })

      .addCase(likeAPiCall.rejected, (state, action) => {
        state.likeloading = false
        state.error = action.payload as string
      })
      //trending news
      .addCase(trendingnewsApiCall.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(trendingnewsApiCall.fulfilled, (state, action) => {
        state.loading = false
        // state.article.summary = action.payload.data as string[]
        state.trendingNews = action.payload.data as NewsInterface[]
        console.log(action.payload)
      })

      .addCase(trendingnewsApiCall.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
  },
})

export default newsSlice.reducer
export const { showCureentNotesData, searchNews } = newsSlice.actions
