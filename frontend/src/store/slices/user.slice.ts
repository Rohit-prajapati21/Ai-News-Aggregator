import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type {
  InitialState,
  LoginData,
  ProfileUpdate,
  SignUpData,
  UserApiResponse,
} from '../../interface/user.interface'
import axios from 'axios'

const Base_Url = 'http://localhost:8080/api/user'

export const signUpApiCall = createAsyncThunk<
  UserApiResponse,
  SignUpData,
  { rejectValue: string }
>('signup', async (signUpData, { rejectWithValue }) => {
  try {
    const url = Base_Url + '/signup'
    const response = await axios.post(url, signUpData, {
      withCredentials: true,
    })
    return response.data
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return rejectWithValue(error.response?.data?.message || 'server error')
    }
    return rejectWithValue('something went wrong')
  }
})

export const loginApiCall = createAsyncThunk<
  UserApiResponse,
  LoginData,
  { rejectValue: string }
>('login', async (loginData, { rejectWithValue }) => {
  try {
    const url = Base_Url + '/login'
    const response = await axios.post(url, loginData, { withCredentials: true })
    return response.data
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return rejectWithValue(error.response?.data?.message || 'server error')
    }
    return rejectWithValue('something went wrong')
  }
})

export const logOutApiCall = createAsyncThunk<
  UserApiResponse,
  void,
  { rejectValue: string }
>('logout', async (_, { rejectWithValue }) => {
  try {
    const url = Base_Url + '/logout'
    const response = await axios.post(url, {}, { withCredentials: true })
    return response.data
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return rejectWithValue(error.response?.data?.message || 'server error')
    }
    return rejectWithValue('something went wrong')
  }
})

export const profileUpdateApiCall = createAsyncThunk<
  UserApiResponse,
  ProfileUpdate,
  { rejectValue: string }
>('profile', async (updateBody, { rejectWithValue }) => {
  try {
    const url = Base_Url + '/profile'
    const response = await axios.put(url, updateBody, { withCredentials: true })
    return response.data
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return rejectWithValue(error.response?.data?.message || 'server error')
    }
    return rejectWithValue('something went wrong')
  }
})

const initialState: InitialState = {
  userData: {
    id: '',
    fullName: '',
    email: '',
  },
  successMessage: '',
  isAuth: false,
  loading: false,
  error: '',
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(signUpApiCall.pending, (state) => {
        state.loading = true
        state.error = ''
      })
      .addCase(signUpApiCall.fulfilled, (state, action) => {
        state.loading = false
        state.error = ''
        state.successMessage = action.payload.message
        console.log(action.payload)
      })
      .addCase(signUpApiCall.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || 'something went wrong'
      })
      // login
      .addCase(loginApiCall.pending, (state) => {
        state.loading = true
        state.error = ''
      })
      .addCase(loginApiCall.fulfilled, (state, action) => {
        state.loading = false
        state.error = ''
        state.userData.fullName = action.payload.data?.fullName as string
        state.userData.id = action.payload.data?._id as string
        state.userData.email = action.payload.data?.email as string
        state.isAuth = true
        state.successMessage = action.payload.message
      })
      .addCase(loginApiCall.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || 'something went wrong'
      })
      //logout
      .addCase(logOutApiCall.pending, (state) => {
        state.loading = true
        state.error = ''
      })
      .addCase(logOutApiCall.fulfilled, (state, action) => {
        state.loading = false
        state.error = ''
        state.userData.fullName = ''
        state.userData.id = ''
        state.successMessage = action.payload.message
        state.isAuth = false
      })
      .addCase(logOutApiCall.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || 'something went wrong'
      })
      //profile update
      .addCase(profileUpdateApiCall.pending, (state) => {
        state.loading = true
        state.error = ''
      })
      .addCase(profileUpdateApiCall.fulfilled, (state, action) => {
        state.loading = false
        state.error = ''
        if (action.payload.data?.fullName !== state.userData.fullName) {
          state.userData.fullName = action.payload.data?.fullName as string
        }
        if (action.payload.data?.email !== state.userData.email) {
          state.userData.email = action.payload.data?.email as string
        }
        console.log(action.payload)
      })
      .addCase(profileUpdateApiCall.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || 'something went wrong'
      })
  },
})

export default userSlice.reducer
