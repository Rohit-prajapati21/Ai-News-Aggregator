import React from 'react'
import { getNews, trendingnewsApiCall } from '../store/slices/news.slice'
import { useAppDispatch, useAppSelector } from '../helper/hook'
import { useNavigate } from 'react-router-dom'
import { hideSearchbar } from '../store/slices/ui.slice'

function NewsList() {
  const dispatch = useAppDispatch()

  const newsPapers = [
    {
      source: 'The Hindu',
      logo: 'https://www.thehindu.com/theme/images/th-online/thehindu-logo.svg',
    },
    {
      source: 'Indian Express',
      logo: 'https://indianexpress.com/wp-content/themes/indianexpress/images/indian-express-logo-n.svg',
    },
    {
      source: 'Economic Times',
      logo: 'https://economictimes.indiatimes.com/photo/msid-74451948,quality-100/et-logo.jpg',
    },
  ]
  const navigate = useNavigate()
  const loginResponseMsg = useAppSelector((state) => state.user.successMessage)
  return (
    <div className="flex flex-col items-center mt-10 gap-5">
      {newsPapers.map((item) => (
        <div className="border-1">
          <img
            src={item.logo}
            className="w-100 "
            onClick={() => {
              if (loginResponseMsg == 'Login successful') {
                dispatch(getNews(item.source))
                dispatch(trendingnewsApiCall())
                setTimeout(() => {
                  dispatch(hideSearchbar(true))
                  navigate('/dashboard')
                }, 500)
              } else {
                navigate('/login')
              }
            }}
            key={item.source}
          ></img>
        </div>
      ))}
    </div>
  )
}

export default NewsList
