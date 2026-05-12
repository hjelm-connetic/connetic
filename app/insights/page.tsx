"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArrowRight, Calendar, ExternalLink, Mail } from "lucide-react"
import { SubscribeSection } from "@/components/subscribe-section"

const tabs = [
  { id: "newsletter", label: "Newsletter" },
  { id: "education", label: "On Air" },
  { id: "press", label: "Press & Media" },
  { id: "portfolio", label: "Portfolio News" },
]

const newsletters = [
  {
    title: "Connetic Signal - April 2026",
    date: "April 23, 2026",
    description: "A sharp look at how scarcity-driven \"shadow valuations\" can mislead investors — and why disciplined NAV-based investing may offer a clearer path in private markets.",
    href: "https://ilrcrosveowkaurz.public.blob.vercel-storage.com/The%20Connetic%20Signal%20%E2%80%94%20April%202026.pdf",
    image: "/images/connetic-signal-april-2026.png",
  },
]

const educationContent = [
  {
    title: "Banrion Spotlight On: Connetic Ventures",
    date: "May 2025",
    description: "Banrion Capital sits down with Connetic Ventures for an in-depth spotlight on the firm's approach to data-driven venture capital and the publicly registered interval fund.",
    href: "https://www.youtube.com/watch?v=USdJZvgV1Uk",
    image: "https://img.youtube.com/vi/USdJZvgV1Uk/maxresdefault.jpg",
    type: "Video",
  },
  {
    title: "The Most Data-Driven VC in the World? Inside Connetic Ventures",
    date: "2025",
    description: "On the OpenVC Podcast, Chris Hjelm discusses how Wendal evaluates founders in 20 minutes, launching one of the first publicly registered VC funds, and deploying capital at scale.",
    href: "https://www.youtube.com/watch?v=k8qgJxjtEOk",
    image: "https://img.youtube.com/vi/k8qgJxjtEOk/maxresdefault.jpg",
    type: "Podcast",
  },
  {
    title: "Traversing the Private Equity Landscape with Brad Zapp",
    date: "October 2024",
    description: "Brad Zapp joins the TreMonte Financial podcast to discuss his journey from wealth management to founding a digital VC firm and bringing the strategy to the public via SEC registration.",
    href: "https://tremontefinancial.com/2024/10/10/045-traversing-the-private-equity-landscape-opportunities-and-challenges-with-brad-zapp/",
    image: "/images/brad-zapp-podcast.png",
    type: "Podcast",
  },
  {
    title: "BEW 2021 — A Conversation with Chris Hjelm of Connetic Ventures",
    date: "November 2021",
    description: "At Boise Entrepreneur Week, Chris Hjelm explains how Connetic reinvents the VC industry by replacing intuition and bias with AI-driven founder evaluation through Wendal.",
    href: "https://www.youtube.com/watch?v=TG1WAgccfqY",
    image: "https://img.youtube.com/vi/TG1WAgccfqY/maxresdefault.jpg",
    type: "Video",
  },
]

const pressArticles = [
  {
    publication: "LinkNKY",
    headline: "Covington's Connetic Ventures Launches Public 40-Act Interval Fund",
    date: "October 2024",
    href: "https://linknky.com/business/2024/10/03/connetic-ventures-launches-nasdaq-fund/",
  },
  {
    publication: "Cincinnati Business Journal",
    headline: "NKY venture capital firm Connetic launches fund accessible to most investors",
    date: "October 2024",
    href: "https://www.bizjournals.com/cincinnati/inno/stories/fundings/2024/10/24/connetic-venture-capital-firm-launches-access-fund.html",
  },
  {
    publication: "EIN Presswire",
    headline: "Connetic Ventures and AltExchange Partner to Enhance Venture Capital Accessibility",
    date: "2025",
    href: "https://www.einpresswire.com/article/748751900/connetic-ventures-and-altexchange-partner-to-enhance-venture-capital-accessibility-and-reporting-for-rias",
  },
]

const portfolioNews = [
  {
    publication: "Inteum",
    company: "FirstIgnite",
    headline: "Inteum and FirstIgnite Expand AI-Enabled Technology Transfer Under Merit Holdings",
    date: "February 2026",
    href: "https://www.inteum.com/news/inteum-and-firstignite-expand-ai-enabled-technology-transfer-under-merit-holdings/",
  },
  {
    publication: "Utah Business",
    company: "Crew Home",
    headline: "Crew Secures $200k Investment at Utah Tech Week Pitch Competition",
    date: "February 2026",
    href: "https://www.utahbusiness.com/industry/2026/02/03/crew-secures-200k-investment-utah-tech-week-pitch-competition-investor/",
  },
  {
    publication: "Lane Report",
    company: "Proximity",
    headline: "Covington's New Parking Payment Tech Aims to Help Business During Bridge Construction",
    date: "January 2026",
    href: "https://www.lanereport.com/185448/2026/01/covingtons-new-parking-payment-tech-aims-to-help-business-during-bridge-construction/",
  },
  {
    publication: "Benzinga",
    company: "Pavewise",
    headline: "Pavewise Announces $2.5 Million Seed Funding Round",
    date: "October 2025",
    href: "https://www.benzinga.com/pressreleases/25/10/g48351349/pavewise-announces-2-5-million-seed-funding-round",
  },
  {
    publication: "Retail Times",
    company: "Snoots",
    headline: "Snoots Vet's Innovative Design Approach Revolutionises Pet Healthcare",
    date: "May 2025",
    href: "https://retailtimes.co.uk/snoots-vets-innovative-design-approach-revolutionises-pet-healthcare/",
  },
  {
    publication: "Variety",
    company: "Kartel",
    headline: "Kevin Reilly Named CEO of AI Firm Kartel",
    date: "November 2025",
    href: "https://variety.com/2025/tv/news/kevin-reilly-ceo-ai-kartel-1236575721/",
  },
  {
    publication: "MSN / Business Insider",
    company: "Ottonomy",
    headline: "How Ottonomy Robots Are Mapping Last-Mile Delivery with Contextual AI",
    date: "2025",
    href: "https://www.msn.com/en-in/money/news/how-ottonomy-robots-are-mapping-last-mile-delivery-with-contextual-ai/ar-AA21rnkZ",
  },
]

export default function InsightsPage() {
  const [activeTab, setActiveTab] = useState("newsletter")
  const [email, setEmail] = useState("")

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs text-primary mb-6">
              INSIGHTS
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight text-balance">
              Venture capital, explained plainly.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Monthly newsletters, research, and founder resources from the Connetic team.
            </p>
          </div>
        </section>

        {/* Tabs */}
        <section className="pb-24 px-6">
          <div className="max-w-6xl mx-auto">
            {/* Tab Navigation */}
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                    activeTab === tab.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted/30 text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Newsletter Tab */}
            {activeTab === "newsletter" && (
              <div>
                <div className="text-center mb-10">
                  <h2 className="text-2xl font-semibold text-foreground">The Connetic Signal</h2>
                  <p className="mt-2 text-muted-foreground">
                    Our monthly newsletter covering venture capital, fund updates, and market insights.
                  </p>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                  {newsletters.map((item) => (
                    <a
                      key={item.title}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group p-6 rounded-2xl bg-muted/20 border border-border/50 hover:border-primary/50 transition-all"
                    >
                      <div className="aspect-video rounded-lg overflow-hidden mb-4">
                        <Image
                          src={item.image}
                          alt={item.title}
                          width={600}
                          height={338}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                      <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        {item.date}
                      </div>
                      <p className="mt-3 text-sm text-muted-foreground">{item.description}</p>
                      <div className="mt-4 inline-flex items-center gap-2 text-sm text-primary">
                        Read Issue
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Venture Education Tab */}
            {activeTab === "education" && (
              <div>
                <div className="text-center mb-10">
                  <h2 className="text-2xl font-semibold text-foreground">On Air</h2>
                  <p className="mt-2 text-muted-foreground">
                    Recorded conversations, webinars, and event appearances from the Connetic team.
                  </p>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  {educationContent.map((item) => (
                    <a
                      key={item.title}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group rounded-2xl bg-muted/20 border border-border/50 hover:border-primary/50 transition-all overflow-hidden flex flex-col"
                    >
                      <div className="aspect-video w-full overflow-hidden relative">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = "https://img.youtube.com/vi/default/maxresdefault.jpg"
                          }}
                        />
                        <span className="absolute top-3 left-3 px-2 py-1 rounded text-xs font-semibold bg-primary text-primary-foreground uppercase tracking-wide">
                          {item.type}
                        </span>
                      </div>
                      <div className="p-5 flex flex-col flex-1">
                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                          {item.title}
                        </h3>
                        <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                          <Calendar className="w-3 h-3" />
                          {item.date}
                        </div>
                        <p className="mt-3 text-sm text-muted-foreground flex-1">{item.description}</p>
                        <div className="mt-4 inline-flex items-center gap-2 text-sm text-primary">
                          Watch Now
                          <ExternalLink className="w-4 h-4" />
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Press & Media Tab */}
            {activeTab === "press" && (
              <div>
                <div className="text-center mb-10">
                  <h2 className="text-2xl font-semibold text-foreground">In The News</h2>
                  <p className="mt-2 text-muted-foreground">
                    Recent press coverage and media appearances.
                  </p>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  {pressArticles.map((article) => (
                    <a
                      key={article.headline}
                      href={article.href}
                      className="group p-6 rounded-2xl bg-muted/20 border border-border/50 hover:border-primary/50 transition-all flex flex-col"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-medium text-primary uppercase tracking-wider">
                          {article.publication}
                        </span>
                        <span className="text-xs text-muted-foreground">{article.date}</span>
                      </div>
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors flex-1">
                        {article.headline}
                      </h3>
                      <div className="mt-4 inline-flex items-center gap-2 text-sm text-primary">
                        Read Article
                        <ExternalLink className="w-4 h-4" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Portfolio News Tab */}
            {activeTab === "portfolio" && (
              <div>
                <div className="text-center mb-10">
                  <h2 className="text-2xl font-semibold text-foreground">Portfolio News</h2>
                  <p className="mt-2 text-muted-foreground">
                    Latest news and milestones from the Connetic portfolio.
                  </p>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  {portfolioNews.map((article) => (
                    <a
                      key={article.headline}
                      href={article.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group p-6 rounded-2xl bg-muted/20 border border-border/50 hover:border-primary/50 transition-all flex flex-col"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-primary-foreground bg-primary px-2 py-0.5 rounded">
                            {article.company}
                          </span>
                          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                            {article.publication}
                          </span>
                        </div>
                        <span className="text-xs text-muted-foreground">{article.date}</span>
                      </div>
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors flex-1">
                        {article.headline}
                      </h3>
                      <div className="mt-4 inline-flex items-center gap-2 text-sm text-primary">
                        Read Article
                        <ExternalLink className="w-4 h-4" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Newsletter Signup */}
        {/*<section className="py-24 px-6 border-t border-border">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-foreground">Stay in the loop.</h2>
            <p className="mt-4 text-muted-foreground">
              Monthly insights on venture capital, AI investing, and founder resources. No spam.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                // Handle newsletter signup
              }}
              className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-full bg-muted/30 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                required
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>*/}
        <SubscribeSection/>
      </main>

      <Footer />
    </div>
  )
}
