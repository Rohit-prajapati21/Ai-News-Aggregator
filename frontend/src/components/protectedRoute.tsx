import React from 'react'
import { useAppSelector } from '../helper/hook'
import { Navigate, Outlet } from 'react-router-dom'

function ProtectedRoute() {
  const { isAuth } = useAppSelector((state) => state.user)

  return isAuth ? <Outlet /> : <Navigate to="/login" replace />
}

export default ProtectedRoute
