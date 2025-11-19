import React from "react";
import Hero from "../components/Hero";
import AboutSection from "../components/AboutSection";
import ServicesSection from "../components/ServicesSection";
import IndustriesSection from "../components/IndustriesSection";
import CustomerSegments from "../components/CustomerSegments";
import LeadershipSection from "../components/LeadershipSection";
import ContactForm from "../components/ContactForm";
import MarketOpportunity from "../components/MarketOpportunity";

export default function Home(){
  return (
    <>
      <Hero />
      <AboutSection />
      <ServicesSection />
      <MarketOpportunity/>
      <CustomerSegments/>
      <IndustriesSection/>
      <LeadershipSection/>
      {/* add other sections copied from site */}
      <ContactForm />
    </>
  );
}
