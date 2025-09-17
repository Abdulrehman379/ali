'use client'

import React from 'react'

const Contact = () => {
  return (
    <div className="container mx-auto px-4 py-20">
      <h2 className="text-4xl font-bold text-blue-600 mb-6">Contact Us</h2>
      <form className="space-y-4 max-w-xl">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 border border-gray-300 rounded"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 border border-gray-300 rounded"
        />
        <textarea
          rows={4}
          placeholder="Your Message"
          className="w-full p-3 border border-gray-300 rounded"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700"
        >
          Send Message
        </button>
      </form>
    </div>
  )
}

export default Contact
