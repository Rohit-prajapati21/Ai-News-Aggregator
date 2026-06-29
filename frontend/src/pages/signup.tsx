import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../helper/hook'
import { signUpApiCall } from '../store/slices/user.slice'

interface SignUpData {
  fullName: string
  email: string
  password: string
}

export default function Signup() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const fullNameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const passwordRef = useRef<HTMLInputElement>(null)
  const confirmPasswordRef = useRef<HTMLInputElement>(null)
  const [checkPassword, setCheckPassword] = useState('')

  // const signUpResponseMsg = useAppSelector((state) => state.user.successMessage)

  const checkError = () => {
    if (checkPassword) {
      const password = checkPassword
      if (password.length < 8) {
        console.log('length')
        setError('Password must be at least 8 characters long.')
      } else if (!/[A-Z]/.test(password)) {
        setError('Password must contain at least one uppercase letter.')
      } else if (!/[a-z]/.test(password)) {
        setError('Password must contain at least one lowercase letter.')
      } else if (!/[0-9]/.test(password)) {
        setError('Password must contain at least one number.')
      } else if (!/[!@#$%^&*]/.test(password)) {
        setError('Password must contain at least one special character.')
      } else {
        setError('')
      }
    }
  }

  const handleSignUpForm = () => {
    const formData: SignUpData = {
      fullName: '',
      email: '',
      password: '',
    }

    if (fullNameRef.current) {
      formData.fullName = fullNameRef.current.value
    }

    if (emailRef.current) {
      formData.email = emailRef.current.value
    }
    if (passwordRef.current?.value) {
      if (confirmPasswordRef.current?.value === passwordRef.current?.value) {
        formData.password = passwordRef.current.value
      } else {
        setError('password mismatch!')
      }
    }

    if (
      formData.email != '' &&
      formData.fullName != '' &&
      formData.password != ''
    ) {
      dispatch(signUpApiCall(formData))
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white rounded-xl p-6 shadow-sm border border-gray-200 mt-10">
      <h1 className="text-2xl font-bold text-center">Create Account</h1>
      <form className="mt-6 space-y-4">
        <input
          type="text"
          placeholder="Full Name"
          ref={fullNameRef}
          className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-600"
        />

        <input
          type="email"
          placeholder="Email Address"
          ref={emailRef}
          className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-600"
        />

        <div>
          <input
            type="password"
            placeholder="Password"
            ref={passwordRef}
            onChange={(event) => {
              setCheckPassword(event.target.value)
              checkError()
            }}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-600"
          />
          {error && <span className="text-sm text-red-600 ml-2">{error}</span>}
        </div>
        <div>
          <input
            type="password"
            placeholder="Confirm Password"
            ref={confirmPasswordRef}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-600"
          />
          {error == 'password mismatch!' && (
            <span className="text-sm text-red-600 ml-2">{error}</span>
          )}
        </div>
        <button
          type="button"
          className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700"
          onClick={() => {
            if (error.length == 0) {
              handleSignUpForm()
            }
          }}
        >
          Create Account
        </button>
      </form>

      <p className="text-center text-sm text-gray-500 mt-4">
        Already have an account?{' '}
        <Link to="/login" className="text-indigo-600 font-medium">
          Sign In
        </Link>
      </p>
    </div>
  )
}
