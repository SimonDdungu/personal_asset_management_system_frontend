import React from 'react'
import SignUp from '@/src/views/auth/sign_up/SignUp'
import AuthGuard from '@/src/context/auth/AuthGuard'

const page = () => {
  return (
    <AuthGuard guestOnly>
      <SignUp />
    </AuthGuard>
  )
}

export default page