import Link from 'next/link'
import React from 'react'

export default function NotFound() {
  return (
    <div className='w-full h-full flex-1 flex flex-col items-center justify-center px-5'>
        <div className='w-max h-full text-center'>
            <h3 className='text-(--darker-blue) text-5xl sm:text-6xl mb-5'>404!</h3>
            <p className='text-(--darker-blue) mb-2 text-sm sm:text-base'>Page Not Found</p>
            <p className='text-sm  text-(--grey-neutral) mb-10'>{"We’re sorry but we can’t find the page you’re looking for."}</p>
            <Link href={"/dashboard"} className='px-5 py-3 font-semibold text-sm sm:text-base bg-blue-700 rounded-lg text-white'>
                Back To Dashboard
            </Link>
        </div>
    </div>
  )
}