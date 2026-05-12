import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ThesisSection } from "@/components/thesis-section"
import { BrokenVCSection } from "@/components/broken-vc-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { DiversitySection } from "@/components/diversity-section"
import { PortfolioSection } from "@/components/portfolio-section"
import { TeamSection } from "@/components/team-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <HeroSection />
        <ThesisSection />
        <BrokenVCSection />
        <HowItWorksSection />
        <DiversitySection />
        <PortfolioSection />
        <TeamSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
