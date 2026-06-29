import { Link, useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../helper/hook'
import type { LoginData } from '../interface/user.interface'
import { loginApiCall } from '../store/slices/user.slice'
import { useEffect, useRef } from 'react'

export default function Login() {
  const emailRef = useRef<HTMLInputElement>(null)
  const passwordRef = useRef<HTMLInputElement>(null)
  const dispatch = useAppDispatch()
  const { error } = useAppSelector((state) => state.user)

  const handleLoginForm = () => {
    const formData: LoginData = {
      email: emailRef.current?.value || '',
      password: passwordRef.current?.value || '',
    }
    if (formData.email != '' && formData.password != '') {
      dispatch(loginApiCall(formData))
    }
  }
  const navigate = useNavigate()
  const { isAuth } = useAppSelector((state) => state.user)
  useEffect(() => {
    if (isAuth) {
      navigate('/')
    }
  }, [isAuth])
  return (
    <div className="max-w-md mx-auto bg-white rounded-xl p-6 shadow-sm border border-gray-200 mt-10">
      <h1 className="text-2xl font-bold text-center">Login</h1>

      <form className="mt-6 space-y-4">
        <div>
          <input
            ref={emailRef}
            type="email"
            placeholder="Email Address"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-600"
          />
          {error && <span className="text-danger">{error}</span>}
        </div>
        <div>
          <input
            ref={passwordRef}
            type="password"
            placeholder="Password"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-600"
          />
          {error && <span className="text-danger">{error}</span>}
        </div>

        <button
          type="button"
          onClick={handleLoginForm}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700"
        >
          Login
        </button>
      </form>

      <p className="text-center text-sm text-gray-500 mt-4">
        Don't have an account?{' '}
        <Link to="/signup" className="text-indigo-600 font-medium">
          Sign Up
        </Link>
      </p>
    </div>
  )
}
