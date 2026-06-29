import { Outlet } from 'react-router-dom'
import Sidebar from '../../components/sidebar'
import Topbar from '../../components/topbar'
import { useEffect } from 'react'
import { useAppDispatch } from '../../helper/hook'
import { hideSearchbar } from '../../store/slices/ui.slice'

function Deshboard() {
  const dispatch = useAppDispatch()
  useEffect(() => {
    dispatch(hideSearchbar(true))
  }, [])
  return (
    <div className="flex flex-row">
      <div className="w-[12%] bg-[#ffffff] border-r-1">
        <Sidebar></Sidebar>
      </div>
      <div className="w-[88%]">
        <div>
          <Topbar />
        </div>
        <Outlet />
      </div>
    </div>
  )
}

export default Deshboard
