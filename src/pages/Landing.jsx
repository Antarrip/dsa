import CallToAction from '../components/landing/CallToAction.jsx'
import Features from '../components/landing/Features.jsx'
import Footer from '../components/landing/Footer.jsx'
import Hero from '../components/landing/Hero.jsx'
import HowItWorks from '../components/landing/HowItWorks.jsx'
import LandingNavbar from '../components/landing/LandingNavbar.jsx'
import Roadmap from '../components/landing/Roadmap.jsx'
import VideoPreview from '../components/landing/VideoPreview.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { problems } from '../data/problems.js'
import { topics } from '../data/topics.js'
import { videos } from '../data/videos.js'

export default function Landing() {
  const { user } = useAuth()
  const ctaTo = user ? '/dashboard' : '/login'

  const stats = [
    { label: 'Topics', value: topics.length },
    { label: 'Problems', value: problems.length },
    { label: 'Video lessons', value: videos.length },
  ]
  const previewVideos = ['RBSGKlAvoiM', 'KLlXCFG5TnA', 'oBt53YbR9Kk'].map((id) => videos.find((v) => v.id === id))

  return (
    <div className="min-h-screen">
      <LandingNavbar loggedIn={!!user} />
      <main>
        <Hero ctaTo={ctaTo} stats={stats} />
        <Features />
        <HowItWorks />
        <Roadmap topics={topics} />
        <VideoPreview videos={previewVideos} ctaTo={ctaTo} />
        <CallToAction ctaTo={ctaTo} />
      </main>
      <Footer />
    </div>
  )
}
