import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  seachbar: false,
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    hideSearchbar: (state, action) => {
      state.seachbar = action.payload
    },
  },
})

export const { hideSearchbar } = uiSlice.actions
export default uiSlice.reducer
