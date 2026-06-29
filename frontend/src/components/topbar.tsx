import React, { useRef } from 'react'
import { CiSearch } from 'react-icons/ci'

import { CgProfile } from 'react-icons/cg'
import { useAppDispatch, useAppSelector } from '../helper/hook'
import { searchNews } from '../store/slices/news.slice'
import { Link } from 'react-router-dom'
function Topbar() {
  const { seachbar } = useAppSelector((state) => state.ui)
  const searchValueRef = useRef<HTMLInputElement>(null)
  const dispatch = useAppDispatch()
  return (
    <div className="px-10 py-5 flex flex-row justify-between">
      <div
        className={`${seachbar ? 'bg-[#f9fafb] w-[40%] flex flex-row px-2 py-1.5 rounded-xl' : ''}`}
      >
        {seachbar && (
          <>
            <CiSearch
              className="text-xl mt-0.5 cursor-pointer"
              onClick={() => {
                dispatch(searchNews(searchValueRef.current?.value))
                console.log(searchValueRef.current?.value)
              }}
            />
            <input
              type="text"
              placeholder="Search article,sources"
              className="w-[99%] border-none outline-none px-2"
              ref={searchValueRef}
            />
          </>
        )}
      </div>
      <div className="flex flex-row text-2xl gap-4">
        <div className="hover:bg-[#f3f4f6] border-1 px-2 py-1 rounded-xl text-[#6b7280]">
          <Link to="profile">
            <CgProfile />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Topbar
