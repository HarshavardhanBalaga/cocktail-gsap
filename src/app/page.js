
import React from 'react'
import gsap from 'gsap'

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';



export default function page() {
  return (
    <div>
      <main>
        <Navbar />
        <Hero />
        <div className='h-dvh'></div>
      </main>
    </div>
  )
}
