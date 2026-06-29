import { CiBookmark, CiShare2 } from 'react-icons/ci'
import { FaLongArrowAltRight } from 'react-icons/fa'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../helper/hook'
import { AiOutlineLike } from 'react-icons/ai'

import { createNotes } from '../store/slices/notes.slice'
import './article.css'
import { getSummary, likeAPiCall } from '../store/slices/news.slice'

function Article() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const location = useLocation()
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

  const { article, loading, error } = useAppSelector((state) => state.news)
  const userId = useAppSelector((state) => state.user.userData.id)
  const isNotes = location.state.isNotes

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
          Unable to load article
        </p>

        <p className="text-gray-500 mt-2 text-center">
          Please check your internet connection or try again in a few moments.
        </p>
      </>
    )
  }
  return (
    <div className="bg-[#f9fafb]  px-10 py-5">
      <h1 className="text-xl font-semibold">{article.title}</h1>
      <p className="text-sm border-s-2 border-primary px-2 mt-1 ">
        {article.description}
      </p>
      <p
        className="text-md mt-2 article-content"
        dangerouslySetInnerHTML={{ __html: article?.content || '' }}
      >
        {/* {article.content} */}
      </p>
      {article.summary.length != 0 && (
        <ul className="list-disc mt-3">
          {article.summary.map((item, index) => (
            <li className={`${bulletColors[index]} marker:text-2xl`}>{item}</li>
          ))}
        </ul>
      )}
      <div className="flex gap-3 mt-8 cursor-pointer">
        <button
          type="button"
          className="flex items-center gap-1 px-3 py-1 bg-[#3C3489]  text-white rounded-md cursor-pointer"
          onClick={() => {
            dispatch(
              likeAPiCall({
                userId,
                newsId: article._id!,
              })
            )
          }}
        >
          <AiOutlineLike />
          <span>{article.like}</span>
        </button>

        {!isNotes && (
          <button
            type="button"
            className="flex items-center gap-1 px-3 py-1 bg-[#3C3489]  text-white rounded-md cursor-pointer"
            onClick={() => {
              dispatch(createNotes(article))
              navigate('/dashboard/notes')
            }}
          >
            <CiBookmark />
            <span>Save</span>
          </button>
        )}

        <button className="flex items-center gap-1 px-3 py-1 bg-[#3C3489] text-white rounded-md cursor-pointer ">
          <CiShare2 />
          <span>Share</span>
        </button>
        {article.summary.length == 0 && (
          <button
            className=" px-3 py-1 bg-[#3C3489] text-white rounded-md cursor-pointer"
            onClick={() => {
              dispatch(getSummary(article.link))
            }}
          >
            AISummary
          </button>
        )}
      </div>
      <div
        className="flex gap-1 text-[#3C3489] mt-2 cursor-pointer"
        onClick={() => {
          if (isNotes) {
            navigate('/dashboard/notes')
          } else {
            navigate('/dashboard')
          }
        }}
      >
        <span>back</span>
        <FaLongArrowAltRight className="relative top-1.5" />
      </div>
    </div>
  )
}

export default Article
