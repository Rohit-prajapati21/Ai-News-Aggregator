import { Link } from 'react-router-dom'
import imgLogo from '../assets/file.png'
import { useAppDispatch, useAppSelector } from '../helper/hook'
import { logOutApiCall } from '../store/slices/user.slice'
function Navebar() {
  const loginResponseMsg = useAppSelector((state) => state.user.successMessage)
  const dispatch = useAppDispatch()
  return (
    <div className="bg-zinc-900 text-white flex px-20 py-5 justify-between">
      <Link to="/">
        <img src={imgLogo} alt="" className="w-15" />
      </Link>
      <div className="relative top-2 text-xl font-semibold">
        <span className="ml-10">News Aggregator</span>
      </div>
      {loginResponseMsg != 'Login successful' && (
        <div className="relative top-2 ">
          <Link to="/signup">
            <button className="bg-indigo-600 px-3 py-1  rounded-lg">
              signUp
            </button>
          </Link>
          <Link to="/login">
            <button className="bg-indigo-600  px-3 py-1 rounded-lg ml-2">
              login
            </button>
          </Link>
        </div>
      )}
      {loginResponseMsg == 'Login successful' && (
        <div className="relative top-2 ">
          <button
            className="bg-indigo-600 px-3 py-1  rounded-lg"
            onClick={() => {
              dispatch(logOutApiCall())
            }}
          >
            LogOut
          </button>
        </div>
      )}
    </div>
  )
}

export default Navebar
