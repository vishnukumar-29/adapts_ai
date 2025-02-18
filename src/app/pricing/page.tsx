import Footer from '@/components/common/Footer'
import Navbar from '@/components/common/Navbar'
import Faq from '@/components/Faq'
import AdaptsPricing from '@/components/pricing/AdaptsPricing'
import Hero from '@/components/pricing/Hero'
import React from 'react'

const page = () => {
    return (
      <div>
      <div className='overflow-hidden'>
          <Navbar/>
          <Hero/>
            </div>
            <AdaptsPricing />
            <Faq />
      <Footer />
        </div>
  )
}

export default page