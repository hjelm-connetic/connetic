"use client"

import { ArrowUpRight } from "lucide-react"
import Image from "next/image"

const portfolioCompanies = [
  {
    name: "Cary Health",
    category: "Healthcare",
    description: "Empowering pharmaceutical companies and health systems to optimize workflows",
    status: "Active",
    logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/cary%20icon-afIkuGcjH7d7MDq17GQRdpHKpGGorZ.jpg",
    website: "https://cary.health/",
  },
  {
    name: "Bizzy Coffee",
    category: "Consumer",
    description: "Organic, ready-to-drink cold brew coffee",
    status: "Active",
    logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bizzy%20icon-f4rPIMvIF4e8I0lOdfnju3Ju5slXj5.jpg",
    website: "https://www.bizzycoldbrew.com/",
  },
  {
    name: "First Ignite",
    category: "EdTech",
    description: "AI-powered business development for universities and research institutions",
    status: "Exited",
    logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/firstignite%20icon-oAh0IVUBceWXGuDSRduJMDAaaSHIFx.jpg",
    website: "https://www.firstignite.com",
  },
  {
    name: "Abre",
    category: "EdTech",
    description: "Modern K-12 data platform",
    status: "Active",
    logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/abre%20icon-5hvGvULojiyTCQt9DSg6MEwjQ8NHrf.jpg",
    website: "https://www.abre.io",
  },
  {
    name: "Letterhead",
    category: "Media",
    description: "Agentic newsletter platform",
    status: "Active",
    logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/letterhead%20icon-9NMVdk3t6N530PGtxb51IXPNFb1je4.jpg",
    website: "https://tryletterhead.com",
  },
  {
    name: "Acorns",
    category: "Fintech",
    description: "Micro-investing app making financial wellness accessible for everyone",
    status: "Active",
    logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/acorns%20icon-NxYVSdtNLM9TmRBDMBDvxaOrgOH4pr.jpg",
    website: "https://www.acorns.com",
  },
]

export function PortfolioSection() {
  return (
    <section id="portfolio" className="relative py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16">
          <div className="max-w-2xl">
            <h2 className="text-sm font-medium text-accent mb-4 tracking-wide uppercase">
              Portfolio
            </h2>
            <p className="text-3xl lg:text-4xl font-semibold text-foreground leading-tight text-balance">
              Backing founders building technology-enabled companies across industries.
            </p>
          </div>
          <a 
            href="/portfolio" 
            className="mt-6 lg:mt-0 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            View all 100+ companies
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Portfolio grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {portfolioCompanies.map((company) => (
            <a
              key={company.name}
              href={company.website}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative p-6 rounded-lg border border-border bg-card hover:border-accent/50 hover:bg-card/80 transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 rounded-lg bg-secondary overflow-hidden flex items-center justify-center">
                  <Image
                    src={company.logo}
                    alt={`${company.name} logo`}
                    width={56}
                    height={56}
                    className="object-cover"
                  />
                </div>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                  company.status === "Exited" 
                    ? "text-[#3db688] bg-[#3db688]/10" 
                    : "text-accent bg-accent/10"
                }`}>
                  {company.status}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-1 group-hover:text-accent transition-colors">
                {company.name}
              </h3>
              <p className="text-sm text-muted-foreground mb-3">
                {company.description}
              </p>
              <span className="text-xs text-muted-foreground uppercase tracking-wide">
                {company.category}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
