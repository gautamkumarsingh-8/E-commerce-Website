import React from 'react'
import Hero from '../../Hero/Hero'
import Features from '../../Features/Features';
import Offers from '../../Offers/Offers';
import Contact from '../Contact/Contact';
import Allproduct from '../Allproduct/Allproduct';
function Home() {
  return (
    <div>
      <Hero/>
      <Features/>
      <Allproduct/>
      <Offers/>
      <Contact/>
    </div>
  )
}

export default Home
