import Link from 'next/link'
import AssetLifestyleImage from "@/assets/backgrounds/auth-background-1.png";
import React from 'react'
import Image from 'next/image';

export default function NotFound() {
  return (
    <div className='relative w-full min-h-screen flex flex-col items-center justify-center px-5'>
      <Image src={AssetLifestyleImage} fill className='object-cover w-full h-full' alt='Background Image'/>
      <div className='absolute z-5 bg-black/80 h-full top-0 bottom-0 left-0 right-0'></div>
        <div className='w-max h-full text-center relative z-999'>
            <h3 className='text-white text-5xl sm:text-6xl mb-5'>404!</h3>
            <p className='text-white mb-2 text-sm sm:text-base'>Page Not Found</p>
            <p className='text-sm  text-gray-300 mb-10'>{"We’re sorry but we can’t find the page you’re looking for."}</p>
            <Link href={"/"} className='px-5 py-3 font-semibold text-sm sm:text-base bg-blue-700  rounded-lg text-white'>
                Back To Home
            </Link>
        </div>
    </div>
  )
}