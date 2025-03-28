import Hero from '@/components/blog-details/Hero'
import Navbar from '@/components/common/Navbar'
import React from 'react'

const page = () => {
  return (
      <div className='overflow-hidden'>
          <div>
              <Navbar />
              <Hero />
          </div>
    </div>
  )
}

export default page