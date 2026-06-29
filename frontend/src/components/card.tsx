import React from 'react'

import { CiShare2 } from 'react-icons/ci'
import { FaLongArrowAltRight } from 'react-icons/fa'
import {
  getArticle,
  showCureentNotesData,
  type NewsArticle,
} from '../store/slices/news.slice'
import { useNavigate } from 'react-router-dom'
import { MdDelete } from 'react-icons/md'

import { useAppDispatch } from '../helper/hook'
import { deleteNotes } from '../store/slices/notes.slice'
import { hideSearchbar } from '../store/slices/ui.slice'
interface Data {
  data: NewsArticle
  isNotes?: boolean
}
function Card({ data, isNotes = false }: Data) {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  return (
    <div className=" border-1 bg-white border-[#3C3489] rounded-2xl px-10 py-2">
      <div>
        <span className="bg-[#E6F1FB] px-3 py-0.5 rounded-xl text-sm font-semibold">
          {data.source}
        </span>
        <span className="ml-2 text-sm text-gray-400">{data.pubDate}</span>
      </div>

      <h3 className="md font-semibold mt-1">{data.title}</h3>
      <p className="text-md mt-1 leading-5">{data.description}</p>
      <hr className="text-gray-400 w-[100%] text-center mt-2" />
      <div className="flex gap-4 mt-2 cursor-pointer">
        {isNotes && (
          <button
            className="flex items-center gap-1 px-3 py-1 bg-[#EAF3DE] rounded-md cursor-pointer"
            onClick={() => {
              dispatch(deleteNotes(data._id as string))
            }}
          >
            <MdDelete />
            <span>delete</span>
          </button>
        )}

        <button className="flex items-center gap-1 px-3 py-1 bg-[#EAF3DE] rounded-md cursor-pointer ">
          <CiShare2 />
          <span>Share</span>
        </button>

        <div className="flex gap-1 relative left-[60%] text-[#3C3489]">
          <span
            onClick={() => {
              if (isNotes) {
                navigate('/dashboard/article', { state: { isNotes: true } })
                dispatch(showCureentNotesData(data))
                dispatch(hideSearchbar(false))
              } else {
                const link = data.link
                dispatch(getArticle(link))
                dispatch(hideSearchbar(false))
                navigate('/dashboard/article', { state: { isNotes: false } })
              }
            }}
          >
            Read more
          </span>
          <FaLongArrowAltRight className="relative top-1.5" />
        </div>
      </div>
    </div>
  )
}

export default Card
