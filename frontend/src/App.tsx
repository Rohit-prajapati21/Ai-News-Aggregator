import Deshboard from './pages/deshboard/deshboard'
import Home from './pages/home'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Signup from './pages/signup'
import Login from './pages/login'
import NewsList from './components/newslist'
import Content from './components/content'
import Article from './components/article'
import Notes from './pages/notes'
import Profile from './pages/profile'
import ProtectedRoute from './components/protectedRoute'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}>
          <Route index element={<NewsList />} />
          <Route path="signup" element={<Signup />} />
          <Route path="login" element={<Login />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Deshboard />}>
            <Route index element={<Content />} />
            <Route path="article" element={<Article />} />
            <Route path="notes" element={<Notes />} />
            <Route path="profile" element={<Profile />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
