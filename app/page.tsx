'use client'

import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import ProjectOverview from './components/ProjectOverview'
import Timeline from './components/Timeline'
import CostBreakdown from './components/CostBreakdown'
import TechnicalFeatures from './components/TechnicalFeatures'
import ProcessFlow from './components/ProcessFlow'
import TeamStructure from './components/TeamStructure'
import RiskAssessment from './components/RiskAssessment'
import SuccessMetrics from './components/SuccessMetrics'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'

export default function Home() {
  const [activeSection, setActiveSection] = useState('overview')

  return (
    <div className="min-h-screen bg-gray-50">
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <main>
        <Hero />
        <ProjectOverview />
        <Timeline />
        <CostBreakdown />
        <TechnicalFeatures />
        <ProcessFlow />
        <TeamStructure />
        <RiskAssessment />
        <SuccessMetrics />
        <ContactForm />
      </main>
      
      <Footer />
    </div>
  )
} 