"use client"

export function DiversitySection() {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-accent/5 via-background to-background" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground text-balance max-w-4xl mx-auto">
            The algorithm doesn&apos;t care who you know.
          </h2>
        </div>

        {/* Two column layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Big stat */}
          <div className="text-center lg:text-left">
            <div className="inline-block">
              <span className="text-8xl lg:text-[10rem] font-bold text-accent leading-none">
                3x
              </span>
            </div>
            <p className="mt-6 text-lg lg:text-xl text-foreground/80 leading-relaxed max-w-lg">
              46% of our portfolio CEOs are women or minorities, roughly 3x 
              the venture industry average. Not because we have a mandate. 
              Because we built the bias out of the process before it could 
              sneak in.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              Source: NBER research shows ~15–17% of VC-backed startups 
              are run by women or minority CEOs. Connetic portfolio data 
              as of 2025.
            </p>
          </div>

          {/* Right side - Visual comparison */}
          <div className="space-y-6">
            {/* Connetic bar */}
            <div className="p-6 rounded-2xl bg-accent/10 border border-accent/30">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-foreground">Connetic Ventures</span>
                <span className="text-2xl font-bold text-accent font-mono">46%</span>
              </div>
              <div className="h-4 rounded-full bg-background overflow-hidden">
                <div 
                  className="h-full rounded-full bg-gradient-to-r from-accent to-[#6ccf66]" 
                  style={{ width: '46%' }}
                />
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                Women & minority CEOs in our portfolio
              </p>
            </div>

            {/* Industry average bar */}
            <div className="p-6 rounded-2xl bg-muted/20 border border-border/50">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-foreground">Venture Industry Average</span>
                <span className="text-2xl font-bold text-muted-foreground font-mono">15%</span>
              </div>
              <div className="h-4 rounded-full bg-background overflow-hidden">
                <div 
                  className="h-full rounded-full bg-muted-foreground/30" 
                  style={{ width: '15%' }}
                />
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                Avg. VC-backed startups with women or minority CEOs (NBER)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
