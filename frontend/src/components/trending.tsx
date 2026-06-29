import React from 'react'
import { useAppDispatch, useAppSelector } from '../helper/hook'
import { useNavigate } from 'react-router-dom'
import { getArticle } from '../store/slices/news.slice'

function Trending() {
  const bulletColors = [
    'marker:text-red-500',
    'marker:text-orange-500',
    'marker:text-amber-500',
    'marker:text-yellow-500',
    'marker:text-lime-500',
    'marker:text-green-500',
    'marker:text-emerald-500',
    'marker:text-cyan-500',
    'marker:text-blue-500',
    'marker:text-purple-500',
  ]

  const trendingNews = useAppSelector((state) => state.news.trendingNews)
  console.log(trendingNews)
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  return (
    <div className="bg-white mt-5 px-8 py-3 rounded-lg">
      <h1 className="text-xl font-semibold text-center">Top Stories</h1>
      <ul className="list-disc mt-4">
        {trendingNews.map((item, index) => (
          <li
            className={`${bulletColors[index]} marker:text-xl text-sm cursor-pointer`}
            onClick={() => {
              // dispatch(showCureentNotesData(item))
              dispatch(getArticle(item.link))
              navigate('/dashboard/article', { state: { isNotes: false } })
            }}
          >
            {item.title}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Trending
