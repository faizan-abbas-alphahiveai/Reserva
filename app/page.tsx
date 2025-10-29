'use client'

import ContactForm from "@/components/layout/contact"
import FAQSection from "@/components/layout/faq"
import FeaturesSection from "@/components/layout/features"
import Footer from "@/components/layout/footer"
import HeroSection from "@/components/layout/herosection"
import PricingSection from "@/components/layout/pricing"
import Testimonials from "@/components/layout/testimonials"
import FreeTrialSection from "@/components/layout/trial"
import Navbar from "@/components/layout/navbar";

export default function Home() {
  
  return (
    <div className="bg-white">
      <Navbar />
     <HeroSection />
     <FeaturesSection />
     <PricingSection />
     <Testimonials /> 
     <FAQSection />
     <FreeTrialSection />
     <ContactForm />
     <Footer /> 
    </div>
  )
}