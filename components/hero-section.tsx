"use client"

import { ArrowRight, Bot, Sparkles, Zap, Brain, Users, Share2 } from "lucide-react"
import { DataVisualization } from "./data-visualization"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background grid pattern - much more subtle */}
      <div className="absolute inset-0 grid-pattern opacity-5" />
      
      {/* Central data visualization */}
      <div className="absolute inset-0 flex items-center justify-center">
        <DataVisualization />
      </div>

      {/* Content overlay */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left column - About */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 text-sm text-muted-foreground border border-border rounded-full px-4 py-1.5">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span>THE ORIGINAL AI VENTURE FUND</span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-semibold text-foreground leading-tight text-balance">
              Venture Capital,{" "}
              <span className="text-accent">Reimagined by AI</span>
            </h1>
            <p className="text-lg lg:text-xl text-foreground/90 leading-relaxed max-w-md">
              We pioneered AI-driven investing. Our fully autonomous AI analyst reviews every application, giving founders everywhere equal access to capital.
            </p>
            <a
              href="https://www.wendal.io/invite/connetic"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-medium hover:bg-primary/90 transition-colors"
              style={{color: "white"}}
            >
              Apply for Funding
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Right column - Wendal AI Feature */}
          <div className="space-y-8 lg:pl-12">
            {/* Wendal AI */}
            <div className="space-y-4 p-6 rounded-xl border border-accent/30 bg-accent/5">
              <div className="inline-flex items-center gap-2 text-sm text-accent">
                <Bot className="w-4 h-4" />
                <span className="font-medium">MEET WENDAL</span>
                <Sparkles className="w-3 h-3" />
              </div>
              <p className="text-xl font-semibold text-foreground">
                Your AI Analyst. 7 Years in the Making.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                Wendal is our fully autonomous AI that replaces traditional human analysts. It evaluates every pitch with consistent rigor, data-driven insights, and zero bias&mdash;giving founders anywhere in the world a fair shot at funding.
              </p>
              
              {/* Wendal benefits */}
              <div className="grid grid-cols-3 gap-3 pt-4">
                <div className="text-center p-3 rounded-lg bg-background/50 border border-border">
                  <Brain className="w-5 h-5 text-accent mx-auto mb-2" />
                  <span className="text-xs text-muted-foreground">Proprietary AI</span>
                </div>
                <div className="text-center p-3 rounded-lg bg-background/50 border border-border">
                  <Users className="w-5 h-5 text-accent mx-auto mb-2" />
                  <span className="text-xs text-muted-foreground">Founder-Focused</span>
                </div>
                <div className="text-center p-3 rounded-lg bg-background/50 border border-border">
                  <Share2 className="w-5 h-5 text-accent mx-auto mb-2" />
                  <span className="text-xs text-muted-foreground">Open Access</span>
                </div>
              </div>
            </div>

            {/* Founder-built */}
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                <span className="w-1 h-1 rounded-full bg-accent" />
                <span>BUILT BY FOUNDERS</span>
                <ArrowRight className="w-3 h-3" />
              </div>
              <p className="text-foreground/80 leading-relaxed">
                We&apos;ve been founders. We know the grind. We built Wendal to change how venture capital works&mdash;and how founders get funded.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground">
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-px h-8 bg-border relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-accent animate-pulse" />
        </div>
      </div>
    </section>
  )
}
