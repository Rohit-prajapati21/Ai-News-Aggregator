import Card from './card'
import Trending from './trending'
import { useAppSelector } from '../helper/hook'

function Content() {
  const { newsData, error, loading, searchNews } = useAppSelector(
    (state) => state.news
  )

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
          Unable to load news
        </p>

        <p className="text-gray-500 mt-2 text-center">
          Please check your internet connection or try again in a few moments.
        </p>
      </>
    )
  }

  if (newsData.length === 0) {
    return (
      <p className="text-gray-500 mt-50 text-center">
        No news available at the moment.
      </p>
    )
  }

  return (
    <div className="bg-[#EAF3DE] flex gap-4">
      <div className="flex flex-col px-5 py-4 gap-3 w-[65%]">
        {searchNews.length > 0 &&
          searchNews.map((item) => <Card key={item.link} data={item} />)}
        {searchNews.length == 0 &&
          newsData.map((item) => <Card key={item.link} data={item} />)}
      </div>

      <div className="w-[30%]">
        <Trending />
      </div>
    </div>
  )
}
export default Content
