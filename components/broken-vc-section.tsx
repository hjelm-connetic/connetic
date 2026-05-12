"use client"

import { DoorClosed, Presentation, Clock } from "lucide-react"

const problems = [
  {
    icon: DoorClosed,
    title: "You need a warm intro.",
    description: "92% of deals at top VCs come from their existing network. If you're not already in the room, you're already behind.",
  },
  {
    icon: Presentation,
    title: "You need a great pitch.",
    description: "Most funding decisions are made in the first 10 minutes of a meeting. It's a beauty contest, not an analysis.",
  },
  {
    icon: Clock,
    title: "You need months of patience.",
    description: "The average VC process takes 4-6 months. Most founders get ghosted before they get an answer.",
  },
]

export function BrokenVCSection() {
  return (
    <section className="py-24 lg:py-32 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-muted/20 via-background to-background" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-destructive/10 border border-destructive/20 text-destructive text-sm mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-destructive animate-pulse" />
            THE PROBLEM
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground text-balance">
            Why Traditional VC Is Broken
          </h2>
        </div>

        {/* Three columns */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className="text-center p-8 rounded-2xl bg-muted/10 border border-border/50 hover:border-destructive/30 transition-colors"
            >
              <div className="w-14 h-14 mx-auto mb-6 rounded-xl bg-destructive/10 flex items-center justify-center">
                <problem.icon className="w-7 h-7 text-destructive" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">
                {problem.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {problem.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom statement */}
        <div className="mt-16 text-center">
          <p className="text-xl lg:text-2xl font-medium text-primary">
            We built Wendal to fix all three.
          </p>
        </div>
      </div>
    </section>
  )
}
