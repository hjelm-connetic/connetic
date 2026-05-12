"use client"

import Image from "next/image"
import { Linkedin, Bot, Sparkles } from "lucide-react"

const team = [
  {
    name: "Brad Zapp",
    role: "Managing Partner",
    bio: "Serial entrepreneur with multiple exits and founder of RIA. Leads strategy and fundraising.",
    linkedin: "https://www.linkedin.com/in/zapper/",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bradlinked-NyNiZRlylvQGsGjh6N4wdVHRFMLWHT.jpg",
  },
  {
    name: "Chris Hjelm",
    role: "Partner",
    bio: "Serial founder, data scientist, and quantitative trader. Deep expertise in enterprise technology and financial technology.",
    linkedin: "https://www.linkedin.com/in/christopherhjelm",
    image: "/images/chris-hjelm.jpg",
  },
  {
    name: "JD Audena",
    role: "Principal",
    bio: "Founder background with focus on consumer and B2B software investments.",
    linkedin: "https://www.linkedin.com/in/jdaudena",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/JDlinked-Ly322fPwNkzfmm4KZuR52Z51Bc6wWr.jpg",
  },
  {
    name: "Hannah Creech",
    role: "Lead Developer",
    bio: "Architect behind Wendal. Building the AI infrastructure that powers our analysis.",
    linkedin: "https://www.linkedin.com/in/hannah-creech-3a882420a/",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/hannahlinked-bu66BuB9Tzp7KF8EvFsd5ey7QeVHYS.jpg",
  },
  {
    name: "Lily McCormack",
    role: "Valuation Analyst",
    bio: "Powers the numbers behind our investments. Builds financial models, drives portfolio reporting, and runs founder platform operations.",
    linkedin: "https://www.linkedin.com/in/lilycmccormack/",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/lilylinked-iXZLQwl0HrDyjXB3ntiFrqVDBcIrmT.jpg",
  },
]

export function TeamSection() {
  return (
    <section id="team" className="relative py-32 bg-card">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-2xl mb-16">
          <h2 className="text-sm font-medium text-accent mb-4 tracking-wide uppercase">
            Team
          </h2>
          <p className="text-3xl lg:text-4xl font-semibold text-foreground leading-tight text-balance">
            Founders building the future of venture capital.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            We&apos;ve been in your shoes. We know the grind, the rejection, and the broken system. That&apos;s why we built something different.
          </p>
        </div>

        {/* Team grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((member) => (
            <div
              key={member.name}
              className="group p-6 rounded-lg border border-border bg-background hover:border-accent/50 transition-all duration-300"
            >
              {/* Avatar with headshot */}
              <div className="w-20 h-20 rounded-full bg-secondary mb-5 overflow-hidden relative">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </div>
              
              <h3 className="text-base font-semibold text-foreground">
                {member.name}
              </h3>
              <p className="text-sm text-accent mb-2">
                {member.role}
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                {member.bio}
              </p>
              
              {/* LinkedIn link */}
              <a 
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:border-accent/50 hover:bg-accent/10 transition-all"
              >
                <Linkedin className="w-4 h-4 text-muted-foreground" />
              </a>
            </div>
          ))}

          {/* Wendal card - special styling */}
          <div className="group p-6 rounded-lg border border-accent/30 bg-accent/5 hover:border-accent/50 transition-all duration-300">
            {/* Avatar */}
            <div className="w-20 h-20 rounded-full bg-accent/20 mb-5 border border-accent/30 flex items-center justify-center p-2">
              <Image
                src="/images/wendal-icon.png"
                alt="Wendal AI"
                width={64}
                height={64}
                className="object-contain w-full h-full"
              />
            </div>
            
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-base font-semibold text-foreground">
                Wendal
              </h3>
              <Sparkles className="w-3.5 h-3.5 text-accent" />
            </div>
            <p className="text-sm text-accent mb-2">
              AI Analyst
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
              7 years in development. Reviews every application with data-driven precision. No bias. No gatekeeping.
            </p>
            
            {/* LinkedIn link */}
            <a 
              href="https://www.linkedin.com/company/wendal-ai/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full border border-accent/30 flex items-center justify-center hover:border-accent/50 hover:bg-accent/10 transition-all"
            >
              <Linkedin className="w-4 h-4 text-accent" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
