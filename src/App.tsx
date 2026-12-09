import { useState } from 'react'
import { ContactForm } from './components/ContactForm'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Services } from './components/Services'
import { MembersSection } from './components/MembersSection'
import { Navbar } from './components/Navbar'
import { Industries } from './components/Industries'
import { SolutionsSection } from './components/SolutionsSection'

function App() {
  const [industryId, setIndustryId] = useState<string | null>(null)
  return (
    <div className="min-h-screen bg-black font-sans text-white antialiased">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Industries onSelect={setIndustryId} />
        <MembersSection />
        <SolutionsSection industryId={industryId} onSelect={setIndustryId} />
        <ContactForm />
      </main>
      <Footer />
    </div>
  )
}

export default App
