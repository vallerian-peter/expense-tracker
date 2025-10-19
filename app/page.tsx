'use client';

import React from 'react'
import LandingNavbar from './components/landing_navbar'
import TrustedComp from './components/home_components/trusted_comp'
import TextDescription from './components/home_components/text_description'
import { Button } from '@/components/ui/button'
import { BsArrowRight } from 'react-icons/bs'
import LandingPageInfoCards from './components/home_components/landing_page_info_card'

const Home = () => {

  return (
    <div className='relative min-h-screen w-screen px-10 md:px-20 py-5'>
      {/* Background with dots */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#000015] to-blue-950"></div>
      <div className="absolute inset-0 
                      bg-[radial-gradient(#e1e1e150_0.5px,transparent_1px)] 
                      [background-size:16px_16px] 
                      [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,black_50%,black_50%,transparent_100%)]"></div>
      
      <div className="relative z-10">
        <LandingNavbar />

        {/* Landing Page */}
        <section className='landing-page h-full flex flex-col flex-wrap! items-center justify-center mt-30'>
          
          <TrustedComp />
          <TextDescription />
          <div className='flex flex-wrap flex-row items-center justify-evenly gap-4'>
            <Button 
            onClick={() => {window.location.href = '/screens/auth/signin'}}
            className='
              bg-[#fff]
              hover:bg-[#d3d3d3]
              text-[#000]
              font-bold
              w-50
              py-5
            '>Get Started Free <BsArrowRight color='text-[#000]'/> </Button>

            <Button 
            onClick={() => {window.location.href = '/screens/auth/signin'}}
            className='
              bg-transparent
              hover:bg-[#3568ff54]
              border border-[#b1b1b1]
              text-[#fff]
              font-bold
              w-50
              py-5
              
            '>Learn More</Button>
          </div>
          <LandingPageInfoCards />
        </section>
      </div>
    </div>
  )
}

export default Home
