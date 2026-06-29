import { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../helper/hook'
import type { ProfileUpdate } from '../interface/user.interface'
import { profileUpdateApiCall } from '../store/slices/user.slice'
import { hideSearchbar } from '../store/slices/ui.slice'

export default function Profile() {
  const dispatch = useAppDispatch()
  useEffect(() => {
    dispatch(hideSearchbar(false))
  }, [])
  const userData = useAppSelector((state) => state.user.userData)
  const [editable, setEditable] = useState<string[]>([])
  const [name, setName] = useState<string>(userData.fullName)
  const [email, setEmail] = useState<string>(userData.email)
  const [password, setPassword] = useState<string>('')

  const handleProfileData = () => {
    const formData: ProfileUpdate = {}
    if (userData.fullName != name) {
      formData.fullName = name
    }
    if (userData.email != email) {
      formData.email = email
    }
    if (password) {
      formData.password = password
    }
    if (Object.keys(formData).length > 0) {
      formData.id = userData.id
      dispatch(profileUpdateApiCall(formData))
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white rounded-xl p-6 shadow-sm border border-gray-200 mt-10">
      <h1 className="text-2xl font-bold text-center">Profile</h1>

      <form className="mt-6 space-y-4 ">
        <div>
          <input
            type="text"
            placeholder="FullName"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-600"
            onChange={(event) => setName(event.target.value)}
            value={name}
            disabled={!editable.includes('fullName')}
            // value={userData.fullName}
          />
          <button
            className="bg-indigo-500 px-3 py-1 text-white rounded-lg mt-2 cursor-pointer"
            type="button"
            onClick={() => {
              setEditable([...editable, 'fullName'])
            }}
          >
            Edit
          </button>
        </div>

        <div>
          <input
            type="email"
            placeholder="Email Address"
            onChange={(event) => setEmail(event.target.value)}
            value={email}
            disabled={!editable.includes('email')}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-600 cursor-pointer"
          />
          <button
            className="bg-indigo-500 px-3 py-1 text-white rounded-lg mt-2"
            type="button"
            onClick={() => {
              setEditable([...editable, 'email'])
            }}
          >
            Edit
          </button>
        </div>

        <div>
          <input
            type="password"
            placeholder="Password"
            onChange={(event) => setPassword(event.target.value)}
            value={password}
            disabled={!editable.includes('password')}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-600 cursor-pointer"
          />
          <button
            type="button"
            className="bg-indigo-500 px-3 py-1 text-white rounded-lg mt-2"
            onClick={() => {
              setEditable([...editable, 'password'])
            }}
          >
            Edit
          </button>
        </div>

        <button
          type="button"
          onClick={handleProfileData}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700"
        >
          Save
        </button>
      </form>
    </div>
  )
}
