import { useState } from 'react'
import AuthModal from '../components/auth/AuthModal'
import Navbar from '../components/Navbar'
import HeroSection from '../components/landing/HeroSection'
function LandingPage() {
      const [isAuthOpen, setIsAuthOpen] = useState(false)

  return (
    <>
    <Navbar onOpenAuth={() => setIsAuthOpen(true)} />
      <main>
      <HeroSection onOpenAuth={() => setIsAuthOpen(true)} />
      </main>
      {isAuthOpen && (
        <AuthModal onClose={() => setIsAuthOpen(false)} />
      )}
    </>
  )
}

export default LandingPage


