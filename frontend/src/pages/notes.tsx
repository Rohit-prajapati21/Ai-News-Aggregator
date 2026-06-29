import React, { useEffect } from 'react'
import Card from '../components/card'
import { useAppDispatch, useAppSelector } from '../helper/hook'
import { getNotes } from '../store/slices/notes.slice'
import { hideSearchbar } from '../store/slices/ui.slice'

function Notes() {
  const { notesData, loading, error } = useAppSelector((state) => state.notes)
  const userId = useAppSelector((state) => state.user.userData.id)
  const dispatch = useAppDispatch()
  useEffect(() => {
    dispatch(getNotes(userId))
    dispatch(hideSearchbar(false))
  }, [])
  if (loading) {
    return (
      <div className="flex justify-center items-center mt-20 ">
        <div className="w-10 h-10 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
      </div>
    )
  }

  if (error) {
    return (
      <>
        <p className="text-lg font-semibold text-red-600 text-center mt-50">
          Unable to load notes
        </p>

        <p className="text-gray-500 mt-2 text-center">
          Please check your internet connection or try again in a few moments.
        </p>
      </>
    )
  }

  if (notesData.length === 0) {
    return (
      <p className="text-gray-500 mt-50 text-center">
        No notes available at the moment.
      </p>
    )
  }
  return (
    <div className="px-10 py-5 flex flex-col gap-2">
      {notesData.map((item) => (
        <Card key={item.title} data={item} isNotes={true} />
      ))}
    </div>
  )
}

export default Notes
