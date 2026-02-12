import React from 'react'
import NavBar from '../Component/NavBar'

import HeroSection from '../Component/HeroSection'
import AiTools from '../Component/AiTools'
import Testimonial from '../Component/Testimonial'
import Plan from '../Component/Plan'
import Footer from '../Component/Footer'

function Home() {
  return (
    <>
  <NavBar />
  <HeroSection />
  <AiTools />
  <Testimonial />
  <Plan />
  <Footer />
    </>
  )
}

export default Home