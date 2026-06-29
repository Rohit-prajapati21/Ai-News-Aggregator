import type { NewsInterface } from './news.interface'

export interface InitialStateForNotes {
  notesData: NewsInterface[]
  loading: boolean
  error: string | null
}
