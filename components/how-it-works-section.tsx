"use client"

import { ArrowRight } from "lucide-react"
import Link from "next/link"

const steps = [
  {
    number: "01",
    title: "Chat With Wendal",
    description: "Your application IS the conversation. Spend 20 minutes with Wendal, our AI analyst. No pitch deck, no warm intro, no resume. Just answer honestly. Wendal is measuring resiliency, grit, leadership, temperament, and more with zero bias.",
  },
  {
    number: "02",
    title: "Decision in 3 Business Days",
    description: "92% of founders receive a clear yes or no within 3 business days. If it's a no, you'll know why. We don't ghost.",
  },
  {
    number: "03",
    title: "Meet the Team (8% of Applicants)",
    description: "If Wendal flags your application, you'll get a call with one of our partners. This is a conversation, not a pitch, we've already done our homework on you.",
  },
  {
    number: "04",
    title: "Investment Decision Within 2 Weeks",
    description: "If we want to move forward after the team call, we move fast. Final diligence is handled by Wendal: automated, thorough, and quick. From first conversation to term sheet in roughly 2 weeks. We write $250K–$500K checks at pre-seed and seed into software-driven businesses valued at $15M or below.",
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            THE PROCESS
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground text-balance">
            A fair shot. A fast answer. No pitch required.
          </h2>
        </div>

        {/* Timeline - horizontal on desktop, vertical on mobile */}
        <div className="relative">
          {/* Desktop horizontal timeline */}
          <div className="hidden lg:block">
            {/* Connection line */}
            <div className="absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-primary/50 via-primary to-primary/50" />
            
            <div className="grid grid-cols-4 gap-8">
              {steps.map((step, index) => (
                <div key={index} className="relative pt-8">
                  {/* Step number circle */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-background border-2 border-primary flex items-center justify-center">
                    <span className="text-lg font-mono font-bold text-primary">{step.number}</span>
                  </div>
                  
                  {/* Content */}
                  <div className="pt-16 text-center">
                    <h3 className="text-lg font-bold text-foreground mb-3">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile vertical timeline */}
          <div className="lg:hidden space-y-8">
            {steps.map((step, index) => (
              <div key={index} className="relative pl-16">
                {/* Vertical line */}
                {index < steps.length - 1 && (
                  <div className="absolute left-6 top-14 bottom-0 w-0.5 bg-primary/30" />
                )}
                
                {/* Step number circle */}
                <div className="absolute left-0 top-0 w-12 h-12 rounded-full bg-background border-2 border-primary flex items-center justify-center">
                  <span className="text-sm font-mono font-bold text-primary">{step.number}</span>
                </div>
                
                {/* Content */}
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats callout strip */}
        <div className="mt-20 grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-primary/5 border border-primary/20 text-center">
            <div className="text-3xl lg:text-4xl font-bold text-primary font-mono mb-2">8x</div>
            <p className="text-sm text-muted-foreground">faster than the average VC process</p>
          </div>
          <div className="p-6 rounded-2xl bg-primary/5 border border-primary/20 text-center">
            <div className="text-3xl lg:text-4xl font-bold text-primary font-mono mb-2">~200x</div>
            <p className="text-sm text-muted-foreground">Of founders who speak to our team, conversion is roughly 200x higher than traditional VC</p>
          </div>
        </div>

        {/* CTA link */}
        <div className="mt-12 text-center">
          <Link 
            href="/how-it-works"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
          >
            See the full process
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
