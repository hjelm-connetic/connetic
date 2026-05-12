import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArrowRight, Brain, Shield, Users, Target, Heart, Scale, Sparkles, Fingerprint, UserPlus, BarChart3, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export const metadata = {
  title: "Wendal - AI-Powered Investment Analysis | Connetic Ventures",
  description: "Meet Wendal, our fully autonomous AI analyst. Seven years of building the AI that VCs said couldn't exist.",
}

const stats = [
  { value: "25,000+", label: "Founders Assessed" },
  { value: "15,000+", label: "Companies Analyzed" },
  { value: "4,000+", label: "Outcome Data Points" },
  { value: "320,000+", label: "Proprietary Data Points" },
  { value: "34", label: "States Covered" },
]

const assessmentCards = [
  {
    title: "Resiliency",
    description: "How founders respond to setbacks, failure, and adversity.",
    icon: Shield,
  },
  {
    title: "Grit",
    description: "Long-term persistence and passion for goals under pressure.",
    icon: Target,
  },
  {
    title: "Leadership",
    description: "How founders inspire, delegate, and make decisions under uncertainty.",
    icon: Users,
  },
  {
    title: "Dark Triad Risk",
    description: "Measures narcissism, Machiavellianism, and psychopathy traits that predict destructive leadership patterns.",
    icon: Brain,
  },
  {
    title: "Temperament",
    description: "Emotional stability and behavioral consistency in high-stakes environments.",
    icon: Heart,
  },
  {
    title: "Accountability",
    description: "Ownership mentality and how founders respond when things go wrong.",
    icon: Scale,
  },
  {
    title: "Conscientiousness",
    description: "Attention to detail, organization, and follow-through on commitments.",
    icon: Target,
  },
  {
    title: "Humor",
    description: "Ability to stay grounded, build culture, and navigate stress with perspective.",
    icon: Sparkles,
  },
]

const portfolioValueCards = [
  {
    title: "Hiring Intelligence",
    description: "Portfolio companies can use Wendal to assess candidates for open roles. Select the role, get prescriptive feedback on who to hire.",
    icon: UserPlus,
  },
  {
    title: "Candidate Ranking",
    description: "Invite candidates directly into Wendal. It flags the best fit based on role requirements and team dynamics.",
    icon: BarChart3,
  },
  {
    title: "Team Development",
    description: "Our staff psychologist conducts deep-dive team sessions and 1:1 CEO coaching. Everyone loves Wendal for hiring.",
    icon: MessageSquare,
  },
]

export default function WendalPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Section 1: Hero */}
        <section className="relative pt-32 pb-24 lg:pt-40 lg:pb-32 overflow-hidden">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
          
          <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">MEET WENDAL</span>
              </div>
              
              {/* Headline */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                Seven years of building the AI that VCs said couldn&apos;t exist.
              </h1>
              
              {/* Subhead */}
              <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
                Wendal is our fully autonomous AI analyst. It has interviewed 25,000 founders, learned from 4,000 real-world outcomes, and gets smarter with every conversation.
              </p>
              
              {/* Buttons */}
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button asChild size="lg" className="rounded-full px-8">
                  <a href="https://www.wendal.io/invite/connetic" target="_blank" rel="noopener noreferrer" style={{color: "white"}}>
                    Apply for Funding
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-full px-8">
                  <Link href="/wendal/licensing">
                    License Wendal for Your Fund
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: The Origin Story */}
        <section className="py-24 lg:py-32 border-t border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 text-sm text-muted-foreground mb-4">
                <span className="w-8 h-px bg-primary" />
                <span>WHY WE BUILT IT</span>
              </div>
              
              {/* Headline */}
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
                We needed an analyst. We couldn&apos;t afford one. So we built one.
              </h2>
              
              {/* Body copy */}
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  In the early days of Connetic, we were cash-strapped and determined to fund great companies all across America, not just the ones near us, or with connections. We needed an analyst. We couldn&apos;t afford one. So we built Wendal.
                </p>
                <p>
                  The hard part wasn&apos;t the technology. It was the data. Unlike public markets, you can&apos;t backtest a venture algorithm. You have to get it into the wild, invest real capital, wait for outcomes, and learn from what happened. It took seven years. Now we have 25,000 founders, 15,000 companies, and 4,000+ real outcomes in our dataset. We are algorithmic and predictable in a space that has never been either.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: The Dataset */}
        <section className="py-24 lg:py-32 bg-muted/20 border-t border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 text-sm text-muted-foreground mb-4">
                <span className="w-8 h-px bg-primary" />
                <span>THE DATA</span>
                <span className="w-8 h-px bg-primary" />
              </div>
              
              {/* Headline */}
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Seven years of outcomes. One proprietary dataset.
              </h2>
            </div>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {stats.map((stat) => (
                <div 
                  key={stat.label}
                  className="p-6 rounded-2xl bg-background border border-border text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold text-foreground font-mono">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: What Wendal Measures */}
        <section className="py-24 lg:py-32 border-t border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 text-sm text-muted-foreground mb-4">
                <span className="w-8 h-px bg-primary" />
                <span>THE ASSESSMENT</span>
                <span className="w-8 h-px bg-primary" />
              </div>
              
              {/* Headline */}
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                We don&apos;t analyze your pitch. We analyze you.
              </h2>
              
              {/* Subhead */}
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Wendal uses industrial psychology and machine learning to assess founders across eight dimensions.
              </p>
            </div>
            
            {/* Assessment Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {assessmentCards.map((card) => (
                <div 
                  key={card.title}
                  className="group p-6 rounded-2xl bg-muted/20 border border-border hover:border-primary/50 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <card.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {card.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
            
            {/* Note */}
            <p className="mt-12 text-center text-sm text-muted-foreground">
              Wendal measures eight key dimensions using industrial psychology and machine learning. Every founder gets a detailed report.
            </p>
          </div>
        </section>

        {/* Section 4.5: Proprietary Assessments */}
        <section className="py-24 lg:py-32 bg-gradient-to-b from-primary/5 to-transparent border-t border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 text-sm text-muted-foreground mb-4">
                <span className="w-8 h-px bg-primary" />
                <span>YOUR COMPETITIVE ADVANTAGE</span>
                <span className="w-8 h-px bg-primary" />
              </div>
              
              {/* Headline */}
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                See how your team really stacks up.
              </h2>
              
              {/* Subhead */}
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Most founders have never seen a psychological assessment of themselves or their team. Wendal gives you full-length reports on two proprietary dimensions that correlate directly with company success.
              </p>
            </div>
            
            {/* Two Column Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Venture Mind Index */}
              <div className="p-8 rounded-2xl bg-background border border-primary/20 hover:border-primary/40 transition-all">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <Sparkles className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  Venture Mind Index™
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Our proprietary score predicting entrepreneurial aptitude, built from 7 years of outcome data. You get a full report showing exactly where you rank, what it means, and how to improve.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Personalized 20-page report with percentile ranking</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Compare yourself to successful founders in your industry</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Data-backed coaching on where to improve</span>
                  </li>
                </ul>
              </div>
              
              {/* TeamPrint */}
              <div className="p-8 rounded-2xl bg-background border border-primary/20 hover:border-primary/40 transition-all">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <Fingerprint className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  TeamPrint™
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Our proprietary team assessment evaluates team dynamics, role fit, and interpersonal risk using industrial psychology. Get reports on each founding team member.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Individual assessments for each co-founder</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Team dynamics analysis and role recommendations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Predictive risk flags for team breakup patterns</span>
                  </li>
                </ul>
              </div>
            </div>
            
            {/* CTA */}
            <div className="mt-16 text-center">
              <p className="text-lg text-muted-foreground mb-6">
                This insight alone is worth having a conversation with Wendal. See where you stand and how your team compares.
              </p>
              <Button asChild size="lg" className="rounded-full px-8">
                <a href="https://www.wendal.io/invite/connetic" target="_blank" rel="noopener noreferrer">
                  Get Your TeamPrint & Venture Mind Index
                  <ArrowRight className="ml-2 w-4 h-4" />
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Section 5: Value for Portfolio Companies */}
        <section className="py-24 lg:py-32 bg-muted/20 border-t border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 text-sm text-muted-foreground mb-4">
                <span className="w-8 h-px bg-primary" />
                <span>BEYOND THE INVESTMENT</span>
                <span className="w-8 h-px bg-primary" />
              </div>
              
              {/* Headline */}
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Wendal doesn&apos;t stop working after we invest.
              </h2>
            </div>
            
            {/* Three Columns */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {portfolioValueCards.map((card) => (
                <div 
                  key={card.title}
                  className="p-8 rounded-2xl bg-background border border-border"
                >
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                    <card.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {card.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 6: CTA Strip */}
        <section className="py-24 lg:py-32 border-t border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-10">
              Ready to meet Wendal?
            </h2>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="rounded-full px-8">
                <a href="https://www.wendal.io/invite/connetic" target="_blank" rel="noopener noreferrer" style={{color: "white"}}>
                  Apply for Funding
                  <ArrowRight className="ml-2 w-4 h-4" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full px-8">
                <Link href="/wendal/licensing">
                  License Wendal
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
