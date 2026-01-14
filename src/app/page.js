import AboutUsSection from '@/component/AboutUsSection'
import FAQ from '@/component/FAQ'
import HeroSection from '@/component/HeroSection'
import PortfolioSection from '@/component/PortfolioSection'
import ProcessSection from '@/component/ProcessSection'
import Service from '@/component/Service'
import ServicesSection from '@/component/ServicesSection'
import Testimonials from '@/component/Testimonials'
import VipCTA from '@/component/VipCTA'
import WhyChooseUs from '@/component/WhyChooseUs'
import React from 'react'

const page = () => {
  return (
    <div>

      <HeroSection/>
      <Service/>
      <AboutUsSection/>
      <ServicesSection/>
      <ProcessSection/>
      <PortfolioSection/>
      <Testimonials/>
      <FAQ/>
      <VipCTA/>
  
    </div>
  )
}

export default page