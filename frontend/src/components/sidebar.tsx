import React, { useState } from 'react'
import {
  TbLayoutDashboard,
  TbTrendingUp,
  TbBookmark,
  TbRss,
  TbGlobe,
  TbDeviceLaptop,
  TbBuildingBank,
  TbMap,
  TbPlane,
  TbBallFootball,
} from 'react-icons/tb'
import { CiLogout } from 'react-icons/ci'
import { ImProfile } from 'react-icons/im'
import { Link, useNavigate } from 'react-router-dom'
import { useAppDispatch } from '../helper/hook'
import { categorizeNews } from '../store/slices/news.slice'
import { hideSearchbar } from '../store/slices/ui.slice'

function Sidebar() {
  const menu = [
    { label: 'Dashboard', icon: <TbLayoutDashboard size={20} /> },
    { label: 'Saved', icon: <TbBookmark size={20} /> },
  ]

  const topics = [
    { label: 'General', icon: <TbGlobe size={20} /> },
    { label: 'Technology', icon: <TbDeviceLaptop size={20} /> },
    { label: 'Politics', icon: <TbBuildingBank size={20} /> },
    { label: 'National', icon: <TbMap size={20} /> },
    { label: 'International', icon: <TbPlane size={20} /> },
    { label: 'Sports', icon: <TbBallFootball size={20} /> },
    { label: 'Bussiness', icon: <TbBallFootball size={20} /> },
    { label: 'Entertainment', icon: <TbBallFootball size={20} /> },
    { label: 'Education', icon: <TbBallFootball size={20} /> },
  ]

  const settings = [
    {
      label: 'Profile',
      icon: <ImProfile size={20} />,
    },
    {
      label: 'Logout',
      icon: <CiLogout size={20} />,
    },
  ]
  const [activeForMenu, setActiveForMenu] = useState('Dashboard')
  const [activeForTopic, setActiveForTopic] = useState('')
  const [activeForSettings, setActiveForSettings] = useState('')

  const navigate = useNavigate()
  const dispatch = useAppDispatch()

  const redirectToPage = (pageName: string) => {
    if (pageName == 'Saved') {
      navigate('/dashboard/notes')
      dispatch(hideSearchbar(false))
    } else if (pageName == 'Dashboard') {
      dispatch(hideSearchbar(true))
      navigate('/dashboard')
    } else if (pageName == 'Profile') {
      dispatch(hideSearchbar(false))
      navigate('/dashboard/profile')
    }
  }

  return (
    <div className="bg-[#f9fafb]">
      <Link to="/">
        <div className="text-center font-semibold text-lg mt-2">NewsFLow</div>
      </Link>
      <hr className="mt-2 w-[90%] ml-2" />
      <div className="mt-3 flex flex-col items-center gap-2 ">
        <p className="text-center font-semibold text-sm">MENU</p>
        {menu.map((item) => (
          <div
            className={`w-[90%] flex py-1.5 gap-2 px-2  text-sm cursor-pointer hover:bg-[#f3f4f6] rounded-lg ${item.label === activeForMenu && 'bg-[#EBF4FF]'}`}
            onClick={() => {
              setActiveForMenu(item.label)
              setActiveForTopic('')
              setActiveForSettings('')
              redirectToPage(item.label)
            }}
          >
            {item.icon}
            <span className="">{item.label}</span>
          </div>
        ))}
      </div>
      <hr className="mt-2 w-[90%] ml-2" />
      <div className="mt-3 flex flex-col items-center gap-2 ">
        <p className=" font-semibold text-sm">TOPIC</p>
        {topics.map((item) => (
          <div
            className={`w-[90%] flex py-1.5 gap-2 px-2  text-sm cursor-pointer hover:bg-[#f3f4f6] rounded-lg ${item.label === activeForTopic && 'bg-[#EBF4FF]'}`}
            onClick={() => {
              setActiveForTopic(item.label)
              setActiveForMenu('')
              setActiveForSettings('')
              redirectToPage('Dashboard')
              dispatch(categorizeNews(item.label))
            }}
          >
            {item.icon}
            <span>{item.label}</span>
          </div>
        ))}
      </div>
      <hr />
      <div className="mt-3 flex flex-col items-center gap-2 mb-2">
        <p className=" font-semibold text-sm">Settings</p>
        {settings.map((item) => (
          <div
            className={`w-[90%] flex py-1.5 gap-2 px-2  text-sm cursor-pointer hover:bg-[#f3f4f6] rounded-lg ${item.label === activeForSettings && 'bg-[#EBF4FF]'}`}
            onClick={() => {
              setActiveForSettings(item.label)
              setActiveForMenu('')
              setActiveForTopic('')
              redirectToPage(item.label)
            }}
          >
            {item.icon}
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Sidebar
