import React from 'react'
import Login from '@/src/views/auth/login/LogIn'
import AuthGuard from '@/src/context/auth/AuthGuard'

const page = () => {
  return (
    <AuthGuard guestOnly>
      <Login />
    </AuthGuard>
  )
}

export default page