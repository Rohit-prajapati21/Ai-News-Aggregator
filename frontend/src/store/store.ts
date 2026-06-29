import * as toolkit from '@reduxjs/toolkit'
import {
  persistReducer,
  persistStore,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist'
import storageModule from 'redux-persist/lib/storage'

const storage = (storageModule as any).default || storageModule
import newsReducer from './slices/news.slice'
import notesReducer from './slices/notes.slice'
import userReducer from './slices/user.slice'
import uiReducer from './slices/ui.slice'

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['news', 'notes', 'user'],
}

const rootReducer = toolkit.combineReducers({
  news: newsReducer,
  notes: notesReducer,
  user: userReducer,
  ui: uiReducer,
})

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = toolkit.configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
})

export const persistor = persistStore(store)

export type AppDispatch = typeof store.dispatch
export type RootState = ReturnType<typeof store.getState>
