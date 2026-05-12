"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { 
  Clock, 
  MessageSquare, 
  CheckCircle2, 
  Phone, 
  FileSearch, 
  DollarSign,
  ChevronDown,
  ArrowRight
} from "lucide-react"
import { useState } from "react"

const steps = [
  {
    number: "01",
    title: "Apply",
    duration: "5 minutes",
    description: "No pitch deck. No warm introduction. No resume required. Fill out a short application and you're in the queue. Every founder gets the same starting line.",
    icon: ArrowRight,
  },
  {
    number: "02",
    title: "Chat With Wendal",
    duration: "20 minutes",
    description: "Wendal conducts a structured, 20-minute AI-led conversation. It covers your background, your company, your market, and, most importantly, you as a founder. It's measuring resiliency, grit, leadership, temperament, accountability, and more. There are no trick questions. Just answer honestly.",
    icon: MessageSquare,
  },
  {
    number: "03",
    title: "Decision in 3 Business Days",
    duration: null,
    description: "92% of applicants receive a clear pass or no-pass within 3 business days. If it's a pass, you'll get context on why. We don't ghost founders.",
    callout: "92% of founders get an answer in 3 business days.",
    icon: Clock,
  },
  {
    number: "04",
    title: "VC Team Call",
    duration: "8% of applicants",
    description: "If Wendal flags your application, you'll get a call with one of our partners. This is a conversation, not a pitch. We've already done our homework.",
    icon: Phone,
  },
  {
    number: "05",
    title: "Final Diligence",
    duration: "Wendal-automated",
    description: "If we want to move forward, Wendal handles final diligence, collecting documents and automating the analysis. This is where most VC processes stall for months. Ours doesn't.",
    icon: FileSearch,
  },
  {
    number: "06",
    title: "Investment Decision",
    duration: null,
    description: "We write $250K–$500K checks at pre-seed and seed stage into software-driven businesses valued at $15M or below. Of the 8% who advance to our team, we invest in 25%, roughly 2% of all applicants.",
    callout: "Our full process takes approximately 2 weeks. The industry average is 4-6 months.",
    icon: DollarSign,
  },
]

const stats = [
  { value: "92%", label: "Receive a decision in 3 business days" },
  { value: "2 weeks", label: "Average time from application to investment decision" },
  { value: "8x", label: "Faster than the average VC process" },
  { value: "~200x", label: "Higher conversion rate vs. traditional VC for founders who speak to our team" },
]

const criteria = [
  {
    title: "Stage",
    description: "Pre-seed and seed. We want to be your first institutional investor.",
  },
  {
    title: "Check Size",
    description: "$250,000 – $500,000. We lead and co-invest.",
  },
  {
    title: "Valuation",
    description: "$15M and below at time of investment.",
  },
  {
    title: "Geography",
    description: "United States, Canada, and Mexico. 34 states and counting. No warm intros, no need to be on a coast.",
  },
  {
    title: "Industry",
    description: "Software-driven businesses across all industries. We also invest selectively in consumer products.",
  },
]

const faqs = [
  {
    question: "What sectors and industries does Connetic invest in?",
    answer: "We invest where software or technology creates meaningful differentiation. Healthcare to fintech, infrastructure to consumer&mdash;we follow great founders.",
  },
  {
    question: "What stage does Connetic invest at?",
    answer: "We invest at pre-seed and seed stage. Our most common pre-money valuation is $4–8M, but we invest in companies with valuations up to $15M.",
  },
  {
    question: "What regions does Connetic invest in?",
    answer: "We invest coast-to-coast across the United States, Canada, and Mexico. We have funded companies in 34 states and counting. No geographic bias; great founders are everywhere.",
  },
  {
    question: "Do you lead rounds?",
    answer: "Yes. We lead a portion of the rounds we invest in and also co-invest alongside other funds.",
  },
  {
    question: "What is your check size?",
    answer: "We write checks of $250K–$500K at initial investment. We also do follow-on investing in existing portfolio companies.",
  },
  {
    question: "How many investments does Connetic make per year?",
    answer: "We aim to write approximately 30 initial checks per year.",
  },
  {
    question: "Do you invest in SAFEs and convertible notes?",
    answer: "Yes, we invest in all financing structures though we prefer priced equity rounds. We only invest in C-Corps.",
  },
  {
    question: "How long does the application take?",
    answer: "The Wendal conversation takes approximately 20 minutes. That is all the information we need to make an initial decision. No pitch deck required.",
  },
  {
    question: "When will I hear back after applying?",
    answer: "Within 3 business days. If it has been longer than that, email us at info@conneticventures.com.",
  },
  {
    question: "Can I skip Wendal and talk to a person directly?",
    answer: "No. Every founder goes through the same process. That is exactly the point. Wendal ensures every application gets the same rigorous, unbiased evaluation. There are no shortcuts or back channels.",
  },
  {
    question: "Can I reapply if I am passed?",
    answer: "Yes. We suggest waiting at least 6 months to allow your business to meaningfully progress before reapplying. Our algorithm evolves just as your company does.",
  },
  {
    question: "What data does Wendal collect and analyze?",
    answer: "Wendal analyzes data across four dimensions: Team, Terms, Timing, and Technology. We use your data solely for investment evaluation and never share it with third parties.",
  },
]

export default function HowItWorksPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block px-4 py-1.5 text-xs font-medium tracking-widest text-accent uppercase bg-accent/10 rounded-full mb-6">
              The Process
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              A fair shot. A fast answer. No pitch required.
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              We rebuilt the venture capital process from scratch. Here&apos;s exactly what happens when you apply.
            </p>
          </div>
        </section>

        {/* Step-by-Step Process */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-accent/50 to-transparent hidden md:block" />
              
              <div className="space-y-12">
                {steps.map((step, index) => {
                  const Icon = step.icon
                  return (
                    <div key={step.number} className="relative">
                      <div className="flex gap-6 md:gap-8">
                        {/* Step number circle */}
                        <div className="relative z-10 flex-shrink-0">
                          <div className="w-16 h-16 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center">
                            <Icon className="w-6 h-6 text-accent" />
                          </div>
                        </div>
                        
                        {/* Content */}
                        <div className="flex-1 pb-8">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="text-sm font-mono text-accent">{step.number}</span>
                            {step.duration && (
                              <span className="px-2 py-0.5 text-xs bg-muted rounded-full text-muted-foreground">
                                {step.duration}
                              </span>
                            )}
                          </div>
                          <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-3">
                            {step.title}
                          </h3>
                          <p className="text-muted-foreground leading-relaxed">
                            {step.description}
                          </p>
                          {step.callout && (
                            <div className="mt-4 p-4 bg-accent/5 border border-accent/20 rounded-lg">
                              <p className="text-sm font-medium text-accent">
                                {step.callout}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* The Numbers Section */}
        <section className="py-20 px-6 bg-muted/20 border-y border-border">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 text-xs font-medium tracking-widest text-accent uppercase bg-accent/10 rounded-full mb-6">
                By The Numbers
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Fast, fair, and predictable.
              </h2>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat) => (
                <div 
                  key={stat.label}
                  className="p-6 rounded-2xl bg-background border border-border text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold text-accent font-mono mb-2">
                    {stat.value}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What We Look For Section */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 text-xs font-medium tracking-widest text-accent uppercase bg-accent/10 rounded-full mb-6">
                Investment Criteria
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Here&apos;s exactly what we invest in.
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {criteria.map((item) => (
                <div 
                  key={item.title}
                  className="p-6 rounded-2xl bg-muted/20 border border-border/50 hover:border-accent/30 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs Section */}
        <section className="py-20 px-6 bg-muted/20 border-y border-border">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 text-xs font-medium tracking-widest text-accent uppercase bg-accent/10 rounded-full mb-6">
                Common Questions
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Answers before you apply.
              </h2>
            </div>
            
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div 
                  key={index}
                  className="rounded-xl border border-border bg-background overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-muted/50 transition-colors"
                  >
                    <span className="font-medium text-foreground pr-4">
                      {faq.question}
                    </span>
                    <ChevronDown 
                      className={`w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform ${
                        openFaq === index ? "rotate-180" : ""
                      }`} 
                    />
                  </button>
                  {openFaq === index && (
                    <div className="px-6 pb-4">
                      <p className="text-muted-foreground">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Strip */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
              You&apos;ve done the homework. Now let Wendal do theirs.
            </h2>
            <a
              href="https://www.wendal.io/invite/connetic"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 text-lg font-medium bg-accent text-white rounded-full hover:bg-accent/90 transition-colors"
              style={{color: "white"}}
            >
              Apply for Funding
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
