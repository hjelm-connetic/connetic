"use client"

import { ArrowRight, Bot, Sparkles, Clock, Zap, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ContactSection() {
  return (
    <section id="apply" className="relative py-32 bg-background overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent/5 blur-3xl rounded-full" />
      
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 text-sm text-accent mb-6 border border-accent/30 rounded-full px-4 py-2 bg-accent/5">
            <Bot className="w-4 h-4" />
            <span>Powered by Wendal AI</span>
            <Sparkles className="w-3 h-3" />
          </div>
          
          <p className="text-4xl lg:text-5xl font-semibold text-foreground leading-tight mb-6 text-balance">
            Skip the gatekeepers.{" "}
            <span className="text-accent">Apply directly.</span>
          </p>
          <p className="text-xl text-muted-foreground mb-4 max-w-xl mx-auto">
            We invest at pre-seed and seed stages in founders building technology-enabled companies.
          </p>
          <p className="text-base text-foreground/70 mb-10 max-w-xl mx-auto">
            Wendal reviews every application with the same rigor&mdash;whether you&apos;re in Silicon Valley or anywhere else in the world. No warm intros needed. No network required.
          </p>
          
          {/* Benefits */}
          <div className="flex justify-center gap-6 mb-10">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4 text-accent" />
              <span>3 Business Day Response</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Zap className="w-4 h-4 text-accent" />
              <span>Data-Driven Feedback</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Globe className="w-4 h-4 text-accent" />
              <span>North America</span>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 text-base"
            >
              <a href="https://www.wendal.io/invite/connetic" target="_blank" rel="noopener noreferrer" style={{color: "white"}}>
                Apply for Funding
                <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-full px-8 border-border hover:bg-secondary"
              asChild
            >
              <a href="mailto:founders@connetic.vc">
                founders@connetic.vc
              </a>
            </Button>
          </div>

          {/* Response time note */}
          <p className="mt-8 text-sm text-muted-foreground">
            Every founder deserves a fair shot. Wendal makes that possible.
          </p>
        </div>
      </div>
    </section>
  )
}
