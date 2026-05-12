"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { 
  ArrowRight, 
  ArrowLeft,
  MessageSquare, 
  BarChart3, 
  FileSearch, 
  Database,
  TrendingUp,
  Users,
  Rocket,
  Building2,
  CheckCircle2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useState } from "react"

export default function LicensingPage() {
  const [formData, setFormData] = useState({
    name: "",
    fundName: "",
    role: "",
    product: "",
    stageFocus: "",
    volume: "",
    process: "",
  })

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Section 1: Hero */}
        <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
          
          <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
              <span className="text-sm font-medium text-primary tracking-wide">WENDAL FOR VCS</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Built for one fund. Ready for yours.
            </h1>
            
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              We spent 7 years building the AI infrastructure we couldn&apos;t find anywhere else. Two ways to access it: start where you are, or go all in.
            </p>
          </div>
        </section>

        {/* Section 2: Two Products */}
        <section className="py-20 lg:py-28 border-t border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-sm font-medium text-primary tracking-wide">TWO OFFERINGS</span>
              <h2 className="mt-4 text-3xl md:text-4xl font-bold text-foreground">
                Pick your entry point.
              </h2>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* TeamPrint API Card */}
              <div className="relative p-8 lg:p-10 rounded-2xl bg-primary/5 border-2 border-primary/30">
                <div className="absolute -top-3 left-8">
                  <span className="px-3 py-1 text-xs font-semibold bg-primary text-primary-foreground rounded-full">
                    FOUNDER ASSESSMENT
                  </span>
                </div>
                
                <div className="mt-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-foreground">TeamPrint™ API</h3>
                    <span className="px-3 py-1 text-xs font-medium bg-[#e3a84e]/20 text-[#e3a84e] rounded-full">
                      Launching Soon
                    </span>
                  </div>
                  
                  <p className="text-lg text-muted-foreground mb-2">
                    Plug founder psychology directly into your existing workflow.
                  </p>
                  <p className="text-sm text-primary mb-6">
                    Per-assessment pricing. No subscription required.
                  </p>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    TeamPrint is our most battle-tested tool: 7 minutes for the founder, a full psychological profile for you. Plug it into your current process via API. No platform migration required.
                  </p>
                  
                  <div className="space-y-3 mb-8">
                    <p className="text-sm font-medium text-foreground">What you get:</p>
                    {[
                      "Named founder archetype (20+ profiles across 4 behavioral vectors)",
                      "4 core trait scores benchmarked against 25,000+ founders",
                      "Enrichment traits: Temperament, Awareness, Conscientiousness",
                      "Force Index score",
                      "Amplifier Medals: True Grit, High EQ, Honesty, True Unicorn",
                      "AI-generated diligence brief with custom probing questions",
                      "PDF report delivered via API response",
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                        <span className="text-sm text-muted-foreground">{item}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Button variant="outline" className="rounded-full" asChild>
                    <a href="#contact">
                      Join the Waitlist
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </a>
                  </Button>
                </div>
              </div>

              {/* Wendal Platform Card */}
              <div className="relative p-8 lg:p-10 rounded-2xl bg-muted/20 border border-border">
                <div className="absolute -top-3 left-8">
                  <span className="px-3 py-1 text-xs font-semibold bg-muted text-muted-foreground rounded-full border border-border">
                    FULL PLATFORM
                  </span>
                </div>
                
                <div className="mt-4">
                  <h3 className="text-2xl font-bold text-foreground mb-4">Wendal Platform</h3>
                  
                  <p className="text-lg text-muted-foreground mb-2">
                    Replace your entire screening and diligence workflow.
                  </p>
                  <p className="text-sm text-muted-foreground mb-6">
                    Annual subscription. Fund-level pricing.
                  </p>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    The complete system we use to run every deal at Connetic. From first application to close, Wendal handles screening, scoring, diligence, and ongoing portfolio monitoring, with AI at every step.
                  </p>
                  
                  <div className="space-y-3 mb-8">
                    <p className="text-sm font-medium text-foreground">What you get:</p>
                    {[
                      "Full Wendal application and AI-led founder conversation",
                      "Deal review dashboard with Venture Mind Index™ scoring",
                      "TeamPrint™ assessments on every founder",
                      "AI Diligence Room — document upload, anomaly flagging, formal reports",
                      "Automatic Tracxn data enrichment (highest coverage database)",
                      "Deal tracking through full lifecycle for ongoing ML training",
                      "Portfolio monitoring until conclusion",
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                        <span className="text-sm text-muted-foreground">{item}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Button className="rounded-full" asChild>
                    <a href="#contact">
                      Request a Demo
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: TeamPrint Deep Dive */}
        <section className="py-20 lg:py-28 border-t border-border bg-muted/10">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-sm font-medium text-primary tracking-wide">TEAMPRINT™ API</span>
              <h2 className="mt-4 text-3xl md:text-4xl font-bold text-foreground max-w-3xl mx-auto text-balance">
                Seven minutes. A complete psychological profile of every founder you meet.
              </h2>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
              <div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  TeamPrint is built on industrial psychology and benchmarked against 25,000+ founders in our proprietary dataset. It goes far beyond personality typing. It tells you how this specific founder leads, reacts under pressure, communicates, makes decisions, delegates, and takes risk. Then our AI generates a custom diligence brief with probing questions tailored to their unique psychological makeup.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  The output isn&apos;t a generic report. It&apos;s a tool your partners can walk into a meeting with.
                </p>
              </div>
              
              {/* TeamPrint Wheel */}
              <div className="relative aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 rounded-full border-2 border-border/50" />
                <div className="absolute inset-4 rounded-full border border-border/30" />
                <div className="absolute inset-8 rounded-full border border-border/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-xs font-medium text-primary">FOUNDER</span>
                  </div>
                </div>
                
                {/* Quadrant Labels */}
                <div className="absolute top-6 left-1/2 -translate-x-1/2 text-center">
                  <span className="text-sm font-medium text-[#2aa4c1]">Enterprisers</span>
                  <p className="text-xs text-muted-foreground">I Take Charge</p>
                </div>
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center">
                  <span className="text-sm font-medium text-[#3db688]">Collaborators</span>
                  <p className="text-xs text-muted-foreground">I Get Things Done</p>
                </div>
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-center">
                  <span className="text-sm font-medium text-[#6ccf66]">Advocates</span>
                  <p className="text-xs text-muted-foreground">I&apos;m Energized</p>
                </div>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-center">
                  <span className="text-sm font-medium text-[#e3a84e]">Specialists</span>
                  <p className="text-xs text-muted-foreground">I Know Stuff</p>
                </div>
                
                {/* Connecting lines */}
                <div className="absolute inset-0">
                  <svg className="w-full h-full" viewBox="0 0 100 100">
                    <line x1="50" y1="15" x2="50" y2="40" stroke="currentColor" strokeWidth="0.5" className="text-border" />
                    <line x1="50" y1="60" x2="50" y2="85" stroke="currentColor" strokeWidth="0.5" className="text-border" />
                    <line x1="15" y1="50" x2="40" y2="50" stroke="currentColor" strokeWidth="0.5" className="text-border" />
                    <line x1="60" y1="50" x2="85" y2="50" stroke="currentColor" strokeWidth="0.5" className="text-border" />
                  </svg>
                </div>
              </div>
            </div>
            
            {/* 4 Core Trait Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[
                { title: "Leadership", description: "How this founder takes charge. Scored from Volunteer to Leader, benchmarked against all assessed founders." },
                { title: "Social", description: "How this founder builds relationships and communicates. Scored from Reserved to Social." },
                { title: "Reaction", description: "How this founder responds to pressure and urgency. Scored from Gradual to Immediate Reaction." },
                { title: "Technical", description: "How this founder approaches precision and process. Scored from Informal to Technical." },
              ].map((trait) => (
                <div key={trait.title} className="p-6 rounded-xl bg-background border border-border">
                  <h4 className="text-lg font-semibold text-foreground mb-2">{trait.title}</h4>
                  <p className="text-sm text-muted-foreground">{trait.description}</p>
                </div>
              ))}
            </div>
            
            {/* 3 Enrichment Trait Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {[
                { title: "Temperament", description: "How naturally they respond to situations emotionally vs. analytically. Scored across 6 levels." },
                { title: "Awareness", description: "How attuned they are to their environment and the people around them. Scored from Unaware to Aware." },
                { title: "Conscientiousness", description: "How motivated and driven they are. Scored from Idle to Driven." },
              ].map((trait) => (
                <div key={trait.title} className="p-6 rounded-xl bg-background border border-border">
                  <h4 className="text-lg font-semibold text-foreground mb-2">{trait.title}</h4>
                  <p className="text-sm text-muted-foreground">{trait.description}</p>
                </div>
              ))}
            </div>
            
            {/* Amplifier Medals Callout */}
            <div className="p-6 rounded-xl bg-primary/5 border border-primary/20">
              <p className="text-muted-foreground">
                Every report also includes <span className="text-foreground font-medium">Amplifier Medals</span> — rare traits that appear in high-performing founders: True Grit, High Emotional Intelligence, Honesty, and True Unicorn. These are awarded only when the data supports it.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: AI Diligence Brief */}
        <section className="py-20 lg:py-28 border-t border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-sm font-medium text-primary tracking-wide">WHAT MAKES IT DIFFERENT</span>
              <h2 className="mt-4 text-3xl md:text-4xl font-bold text-foreground">
                Not just a profile. A pre-meeting playbook.
              </h2>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Most assessments stop at the profile. TeamPrint doesn&apos;t.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  After scoring the founder, our AI generates a custom diligence brief based on their specific psychological makeup. It surfaces the questions your partners should be asking in the next meeting based on this founder&apos;s particular strengths, blind spots, and risk factors.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  A founder who scores high on leadership alpha but low on conscientiousness gets a different set of probing questions than one who scores high on technical precision but low on social adaptability. The brief is personalized, not templated.
                </p>
              </div>
              
              {/* Document Preview Mockup */}
              <div className="p-8 rounded-2xl bg-muted/20 border border-border">
                <div className="flex items-center gap-3 mb-6">
                  <FileSearch className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium text-foreground">AI Diligence Brief</span>
                </div>
                
                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="text-xs font-medium text-primary">Key Strengths to Validate</div>
                    <div className="h-2 bg-border/50 rounded w-full" />
                    <div className="h-2 bg-border/50 rounded w-4/5" />
                    <div className="h-2 bg-border/50 rounded w-3/4" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="text-xs font-medium text-[#e3a84e]">Risk Factors to Probe</div>
                    <div className="h-2 bg-border/50 rounded w-full" />
                    <div className="h-2 bg-border/50 rounded w-5/6" />
                    <div className="h-2 bg-border/50 rounded w-2/3" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="text-xs font-medium text-[#3db688]">Recommended Diligence Questions</div>
                    <div className="h-2 bg-border/50 rounded w-full" />
                    <div className="h-2 bg-border/50 rounded w-4/5" />
                    <div className="h-2 bg-border/50 rounded w-5/6" />
                    <div className="h-2 bg-border/50 rounded w-3/4" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Wendal Platform Full Stack */}
        <section className="py-20 lg:py-28 border-t border-border bg-muted/10">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-sm font-medium text-primary tracking-wide">WENDAL PLATFORM</span>
              <h2 className="mt-4 text-3xl md:text-4xl font-bold text-foreground">
                The complete operating system for an AI-native fund.
              </h2>
            </div>
            
            <div className="space-y-6 max-w-3xl mx-auto">
              {[
                {
                  icon: MessageSquare,
                  title: "AI Founder Conversation",
                  description: "Every applicant has a structured 20-minute conversation with Wendal. Scored, ranked, and delivered to your dashboard, with no analyst time required for initial screening.",
                },
                {
                  icon: BarChart3,
                  title: "Venture Mind Index™ Scoring",
                  description: "Our proprietary score predicting founder success likelihood, built from 7 years of outcome data across 4,000+ real venture results.",
                },
                {
                  icon: FileSearch,
                  title: "AI Diligence Room",
                  description: "Founders upload their diligence documents: balance sheet, cap table, incorporation docs, term sheet, and more. Built-in AI scripts conduct formal diligence, flag anomalies and questionable terms, and surface findings in a structured report. No more manual document review.",
                },
                {
                  icon: Database,
                  title: "Tracxn Data Enrichment",
                  description: "Every company in your pipeline is automatically enriched with Tracxn data, the highest-coverage private company database we've found, with deeper data than Pitchbook, Crunchbase, or any other provider. Triggers automatically when a company is in both Wendal and Tracxn.",
                },
                {
                  icon: TrendingUp,
                  title: "Lifecycle Deal Tracking",
                  description: "Wendal monitors every portfolio company through their full lifecycle until conclusion. This data feeds back into the model, making our AI smarter on every deal, every year.",
                },
              ].map((feature) => (
                <div key={feature.title} className="flex gap-6 p-6 rounded-xl bg-background border border-border">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h4>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 6: Data Advantage */}
        <section className="py-20 lg:py-28 border-t border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-sm font-medium text-primary tracking-wide">THE DATA ADVANTAGE</span>
              <h2 className="mt-4 text-3xl md:text-4xl font-bold text-foreground">
                You can buy software. You can&apos;t buy this.
              </h2>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">
              {[
                { value: "25,000+", label: "Founders Assessed" },
                { value: "15,000+", label: "Companies Analyzed" },
                { value: "4,000+", label: "Real Venture Outcomes" },
                { value: "320,000+", label: "Proprietary Data Points" },
                { value: "7", label: "Years of Active Training" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl lg:text-4xl font-bold text-foreground font-mono">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
            
            <p className="text-center text-muted-foreground max-w-2xl mx-auto">
              Venture AI cannot be backtested on historical public data. It has to be trained in the wild, on real founders, real investments, and real outcomes. We started that process in 2018. The dataset is the moat. Every assessment we run makes it stronger.
            </p>
          </div>
        </section>

        {/* Section 7: Who This Is For */}
        <section className="py-20 lg:py-28 border-t border-border bg-muted/10">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-sm font-medium text-primary tracking-wide">IDEAL PARTNERS</span>
              <h2 className="mt-4 text-3xl md:text-4xl font-bold text-foreground">
                We&apos;re selective about licensing partners.
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              {[
                {
                  icon: Users,
                  title: "High-Volume Early Stage Funds",
                  description: "Funds receiving 200+ inbound applications per year who want institutional-quality screening without scaling headcount. TeamPrint API is your fastest path to value.",
                },
                {
                  icon: Rocket,
                  title: "Emerging Managers",
                  description: "First and second fund managers who need the infrastructure of a larger fund without the overhead. Wendal gives you an analyst-grade process from day one.",
                },
                {
                  icon: Building2,
                  title: "Multi-Stage Funds Building AI Infrastructure",
                  description: "Established funds adding a proprietary AI layer to sourcing and diligence. The Wendal Platform is your full-stack solution.",
                },
              ].map((card) => (
                <div key={card.title} className="p-8 rounded-2xl bg-background border border-border">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                    <card.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="text-xl font-semibold text-foreground mb-3">{card.title}</h4>
                  <p className="text-muted-foreground">{card.description}</p>
                </div>
              ))}
            </div>
            
            <p className="text-center text-sm text-muted-foreground">
              We do not license to funds that directly compete with our core investment thesis without prior discussion.
            </p>
          </div>
        </section>

        {/* Section 8: Contact Form */}
        <section id="contact" className="py-20 lg:py-28 border-t border-border">
          <div className="max-w-2xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-sm font-medium text-primary tracking-wide">GET IN TOUCH</span>
              <h2 className="mt-4 text-3xl md:text-4xl font-bold text-foreground">
                Let&apos;s talk about what Wendal could do for your fund.
              </h2>
              <p className="mt-4 text-muted-foreground">
                We&apos;re accepting a limited number of licensing partners in 2026. Fill out the form and we&apos;ll follow up within 2 business days.
              </p>
            </div>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Your Name</Label>
                  <Input id="name" placeholder="Jane Smith" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fundName">Fund Name</Label>
                  <Input id="fundName" placeholder="Acme Ventures" />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="role">Your Role</Label>
                <Input id="role" placeholder="General Partner" />
              </div>
              
              <div className="space-y-3">
                <Label>Which product interests you?</Label>
                <RadioGroup defaultValue="both">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="teamprint" id="teamprint" />
                    <Label htmlFor="teamprint" className="font-normal">TeamPrint™ API</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="platform" id="platform" />
                    <Label htmlFor="platform" className="font-normal">Wendal Platform</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="both" id="both" />
                    <Label htmlFor="both" className="font-normal">Both</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="notsure" id="notsure" />
                    <Label htmlFor="notsure" className="font-normal">Not sure yet</Label>
                  </div>
                </RadioGroup>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="stage">Fund Stage Focus</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select stage" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="preseed">Pre-seed</SelectItem>
                      <SelectItem value="seed">Seed</SelectItem>
                      <SelectItem value="seriesa">Series A+</SelectItem>
                      <SelectItem value="multistage">Multi-stage</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="volume">Annual Application Volume</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select volume" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="under100">Under 100</SelectItem>
                      <SelectItem value="100-500">100–500</SelectItem>
                      <SelectItem value="500-1000">500–1,000</SelectItem>
                      <SelectItem value="1000+">1,000+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="process">Tell us about your current screening process</Label>
                <Textarea 
                  id="process" 
                  placeholder="How do you currently handle inbound applications? What's working? What isn't?"
                  rows={4}
                />
              </div>
              
              <Button type="submit" className="w-full rounded-full">
                Request a Demo
              </Button>
              
              <p className="text-center text-xs text-muted-foreground">
                All inquiries are kept confidential.
              </p>
            </form>
          </div>
        </section>

        {/* Back to Wendal Link */}
        <div className="border-t border-border py-8">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <Link 
              href="/wendal" 
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Wendal
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
