import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div className ="flex justify-between items center whit-4 p-4 bg-blue-500">
        <Link href="/">Home page</Link>
        <Link href="/about">About page</Link>
        <Link href="/contact">Contact page</Link>
    </div>
  )
}

export default Navbar