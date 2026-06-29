import { Outlet } from 'react-router-dom'
import Navebar from '../components/navbar'

function Home() {
  return (
    <div className="bg-slate-200 h-screen">
      <Navebar />
      <Outlet />
    </div>
  )
}

export default Home
