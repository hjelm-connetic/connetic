"use client"

import { Bot, Rocket, Network, Zap } from "lucide-react"

const thesisPoints = [
  {
    number: "01",
    title: "AI-First Analysis",
    description: "Wendal, our autonomous AI analyst built over 7 years, reviews every application. No human gatekeepers means equal access for founders everywhere.",
    icon: Bot,
  },
  {
    number: "02", 
    title: "Data-Driven Decisions",
    description: "Every investment decision is backed by proprietary data models. We pioneered AI-driven venture capital and continue to push the boundaries.",
    icon: Zap,
  },
  {
    number: "03",
    title: "Founder Empathy",
    description: "We are founders ourselves. We have been in your shoes. We built Wendal because we experienced the broken fundraising process firsthand.",
    icon: Rocket,
  },
  {
    number: "04",
    title: "Sector Agnostic",
    description: "We invest where software or technology creates meaningful differentiation. Healthcare to fintech, infrastructure to consumer, we follow great founders.",
    icon: Network,
  },
]

export function ThesisSection() {
  return (
    <section id="thesis" className="relative py-32 bg-card">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-2xl mb-20">
          <h2 className="text-sm font-medium text-accent mb-4 tracking-wide uppercase">
            Investment Thesis
          </h2>
          <p className="text-3xl lg:text-4xl font-semibold text-foreground leading-tight text-balance">
            The original AI venture fund. Data-driven intelligence meets founder empathy.
          </p>
        </div>

        {/* Thesis grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {thesisPoints.map((point) => (
            <div
              key={point.number}
              className="group relative p-8 rounded-lg border border-border bg-background hover:border-accent/50 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-6">
                <span className="text-5xl font-bold text-muted/50 font-mono">
                  {point.number}
                </span>
                <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:border-accent/50 group-hover:bg-accent/10 transition-all">
                  <point.icon className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {point.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {point.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats bar */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-5 gap-8 py-12 border-t border-border">
          {[
            { value: "25,000", label: "Founders Assessed" },
            { value: "4,000+", label: "Outcome Data Points" },
            { value: "7", label: "Years of AI Training" },
            { value: "34", label: "States Funded" },
            { value: "8x", label: "More Diverse Than VC Average" },
          ].map((stat) => (
            <div key={stat.label} className="text-center lg:text-left">
              <div className="text-3xl lg:text-4xl font-bold text-foreground font-mono">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
