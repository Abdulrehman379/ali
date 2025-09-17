'use client'

import React from 'react'
import Image from 'next/image'

const Home = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-4xl w-full text-center p-6 bg-white rounded-lg shadow-lg">
        <div className="flex flex-col items-center space-y-6">
          <Image
            src="/hero.jpg"
            alt="Front Image"
            width={150}
            height={150}
            className="rounded-full shadow-lg object-cover"
          />
          <h1 className="text-4xl md:text-5xl font-bold text-blue-600">Welcome to My Website</h1>
          <p className="text-lg text-gray-700">
            This site is built with <strong>Next.js 15</strong>, <strong>TypeScript</strong>, and <strong>Tailwind CSS</strong>.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Home
