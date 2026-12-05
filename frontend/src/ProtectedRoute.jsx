import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

function ProtectedRoute() {
  const token = localStorage.getItem('token')

  // No token: redirect to login
  if (!token) {
    return <Navigate to="/" replace />
  }

  // Check whether the JWT has expired
  try {
    const encodedPayload = token.split('.')[1]

    const base64 = encodedPayload
      .replace(/-/g, '+')
      .replace(/_/g, '/')

    const payload = JSON.parse(atob(base64))

    if (!payload.exp || payload.exp * 1000 <= Date.now()) {
      localStorage.removeItem('token')
      return <Navigate to="/" replace />
    }
  } catch (error) {
    localStorage.removeItem('token')
    return <Navigate to="/" replace />
  }

  return <Outlet />
}

export default ProtectedRoute