import React from 'react'
import HeroSection from './Herosection'
import FeaturedProperties from './FeaturedProperties'
import LocationSection from './LocationSection'
import WhatWeDo from './WhatWeDo'
import TestimonialsSection from './TestimonialsSection'

const Home = () => {
  return (
    <div>
      <HeroSection/>
      <FeaturedProperties/>
      <LocationSection/>
      <WhatWeDo/>
      <TestimonialsSection/>
    </div>
  )
}

export default Home
