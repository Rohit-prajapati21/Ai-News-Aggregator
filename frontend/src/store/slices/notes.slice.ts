import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'
import type { InitialStateForNotes } from '../../interface/notes.interface'
import type { ApiResponse, NewsInterface } from '../../interface/news.interface'

const BASE_URL = 'http://localhost:8080/api/notes'

const initialState: InitialStateForNotes = {
  notesData: [],
  loading: false,
  error: null,
}

export const createNotes = createAsyncThunk<
  ApiResponse,
  NewsInterface,
  { rejectValue: string }
>('create/notes', async (notesBody, { rejectWithValue }) => {
  try {
    console.log('apic all')
    const response = await axios.post(BASE_URL, notesBody, {
      withCredentials: true,
    })
    return response.data
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return rejectWithValue(error.response?.data.message || 'server error')
    }
    return rejectWithValue('something went wrong')
  }
})

export const getNotes = createAsyncThunk<
  ApiResponse,
  string,
  { rejectValue: string }
>('notes/fetch', async (userId, { rejectWithValue }) => {
  try {
    const response = await axios.get(BASE_URL + '/' + userId, {
      withCredentials: true,
    })
    return response.data
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return rejectWithValue(error.response?.data.message || 'server error')
    }
    return rejectWithValue('something went wrong')
  }
})

export const deleteNotes = createAsyncThunk<
  ApiResponse,
  string,
  { rejectValue: string }
>('delete/fetch', async (id, { rejectWithValue }) => {
  try {
    const response = await axios.delete(BASE_URL + '/' + id, {
      withCredentials: true,
    })
    return response.data
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return rejectWithValue(error.response?.data.message || 'server error')
    }
    return rejectWithValue('something went wrong')
  }
})

const notesSlice = createSlice({
  name: 'notes',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Create Note
      .addCase(createNotes.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createNotes.fulfilled, (state, action) => {
        state.loading = false
        state.notesData.unshift(action.payload.data as NewsInterface)
        console.log(action.payload, 'create notes')
      })
      .addCase(createNotes.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload ?? 'Something went wrong'
      })

      // Get Notes
      .addCase(getNotes.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(getNotes.fulfilled, (state, action) => {
        state.loading = false
        state.notesData = action.payload.data as NewsInterface[]
      })
      .addCase(getNotes.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload ?? 'Something went wrong'
      })
      // delete notes
      .addCase(deleteNotes.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteNotes.fulfilled, (state, action) => {
        state.loading = false
        const data = action.payload.data as NewsInterface
        state.notesData = state.notesData.filter((item) => item._id != data._id)
      })
      .addCase(deleteNotes.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload ?? 'Something went wrong'
      })
  },
})

export default notesSlice.reducer
