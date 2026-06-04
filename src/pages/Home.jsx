import React from 'react';
import Navbar from '@/components/landing/Navbar';
import HeroSection from '@/components/landing/HeroSection';
import AIEraSection from '@/components/landing/AIEraSection';
import ServicesSection from '@/components/landing/ServicesSection';
import ProcessSection from '@/components/landing/ProcessSection';
import WhyUsSection from '@/components/landing/WhyUsSection';
import StatsSection from '@/components/landing/StatsSection';
import PricingSection from '@/components/landing/PricingSection';
import BeliefsSection from '@/components/landing/BeliefsSection';
import FAQSection from '@/components/landing/FAQSection';
import ContactSection from '@/components/landing/ContactSection';
import Footer from '@/components/landing/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AIEraSection />
      <ServicesSection />
      <ProcessSection />
      <WhyUsSection />
      <StatsSection />
      <PricingSection />
      <BeliefsSection />
      <FAQSection />
      <ContactSection />
      <Footer />
    </div>
  );
}