"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { ArrowLeft, Search, Filter, ExternalLink, MapPin, Calendar } from "lucide-react"
import { Input } from "@/components/ui/input"

const portfolioCompanies = [
  { company: "1Fort", hq: "New York", founded: "2022", industry: "AI & Machine Economies", description: "AI-powered preventive insurance", website: "https://www.1fort.com", exited: false },
  { company: "409ai", hq: "Ontario", founded: "2024", industry: "AI & Machine Economies", description: "AI-based cap table management platform", website: "https://www.409ai.com", exited: false },
  { company: "4degrees", hq: "Illinois", founded: "2017", industry: "Programmable Workflows", description: "Relationship intelligence software built for relationship-centric industries", website: "https://www.4degrees.ai", exited: false },
  { company: "86Repairs", hq: "Illinois", founded: "2018", industry: "Programmable Workflows", description: "Repair and maintenance management platform built for the restaurant industry", website: "https://www.86repairs.com", exited: false },
  { company: "Abra", hq: "North Carolina", founded: "2024", industry: "AI & Machine Economies", description: "AI-Powered Vendor/Supplier Intelligence Platform", website: "https://www.abraai.com", exited: false },
  { company: "Abre", hq: "Ohio", founded: "2017", industry: "Programmable Workflows", description: "K-12's #1 modern data solution", website: "https://www.abre.io", exited: false },
  { company: "Acorns", hq: "California", founded: "2012", industry: "Future of Finance", description: "App-based platform for spare change investment", website: "https://www.acorns.com", exited: false },
  { company: "Agricycle", hq: "Wisconsin", founded: "2019", industry: "Next-Gen HealthTech", description: "Upcycling natural fruit overabundance and diverting food waste", website: "https://www.agricycle.com", exited: false },
  { company: "Alt Exchange", hq: "Colorado", founded: "2013", industry: "Future of Finance", description: "AI-driven technology to automate managing alternative investments", website: "https://www.altexchange.com", exited: true },
  { company: "Athotel", hq: "Illinois", founded: "2015", industry: "Modern Consumer Systems", description: "Social travel agency turning social media inspiration into IRL experiences", website: "https://www.athotel.com", exited: false },
  { company: "Athlyt", hq: "Idaho", founded: "2021", industry: "Programmable Workflows", description: "Sportfolio program empowering student-athletes with education and earning opportunities", website: "https://www.athlyt.com", exited: false },
  { company: "Banrion Capital", hq: "Illinois", founded: "2022", industry: "Future of Finance", description: "Alternatives technology platform built by advisors for advisors", website: "https://www.banrion.com", exited: false },
  { company: "Base", hq: "Florida", founded: "2022", industry: "Modern Consumer Systems", description: "Membership club bringing great minds together for curated social experiences", website: "https://www.base.com", exited: false },
  { company: "Bizzy Coffee", hq: "Minnesota", founded: "2015", industry: "Sustainable Platforms", description: "Organic, Ready-to-Drink Cold Brew Coffee", website: "https://www.bizzycoffee.com", exited: false },
  { company: "Branded Hospitality", hq: "New York", founded: "2017", industry: "Future of Finance", description: "Investment, advisory and media platform at the intersection of hospitality and technology", website: "https://www.branded-hospitality.com", exited: false },
  { company: "Bump", hq: "California", founded: "2022", industry: "Creative Economies", description: "Wealth-building banking platform for creators", website: "https://www.bump.app", exited: false },
  { company: "Campus Ink", hq: "Illinois", founded: "2015", industry: "Creative Economies", description: "Merch platform built for students & athletes", website: "https://www.campusink.com", exited: false },
  { company: "Card.io", hq: "Texas", founded: "2022", industry: "Modern Consumer Systems", description: "Gamified movement app transforming cardio into a social game", website: "https://www.card.io", exited: false },
  { company: "Cary Health", hq: "Washington DC", founded: "2017", industry: "Next-Gen HealthTech", description: "Empowering pharmaceutical companies and health systems to optimize workflows", website: "https://www.caryhealth.com", exited: false },
  { company: "Character", hq: "Illinois", founded: "2022", industry: "Modern Consumer Systems", description: "Modern home improvement brand for the next generation", website: "https://www.characterhome.com", exited: false },
  { company: "Chezuba", hq: "California", founded: "2017", industry: "Sustainable Platforms", description: "One-stop destination for corporate social responsibility needs", website: "https://www.chezuba.com", exited: false },
  { company: "Crew Home", hq: "Arizona", founded: "2023", industry: "Modern Consumer Systems", description: "Set-and-forget trash management app for short-term rental operators and homeowners, available in 20+ states", website: "https://crewhomeapp.com", exited: false },
  { company: "Claira", hq: "Michigan", founded: "2019", industry: "AI & Machine Economies", description: "AI chatbot built exclusively for HR professionals", website: "https://www.claira.com", exited: false },
  { company: "Cloud Range Cyber", hq: "Tennessee", founded: "2018", industry: "Security Intelligence", description: "Virtual Cyber Range for Cyber Defense Simulation Training", website: "https://www.cloudrange.io", exited: false },
  { company: "Cloverleaf", hq: "Ohio", founded: "2016", industry: "Programmable Workflows", description: "Automated Coaching that integrates into day-to-day workflow", website: "https://www.cloverleaf.me", exited: false },
  { company: "Crema", hq: "Mexico City", founded: "2021", industry: "Future of Finance", description: "Borderless money transfers for remote workers and freelancers", website: "https://www.crema.app", exited: false },
  { company: "Cusa Tea", hq: "Colorado", founded: "2017", industry: "Sustainable Platforms", description: "Award winning coffee & teas for real and busy people", website: "https://www.cusatea.com", exited: false },
  { company: "DataRobot", hq: "Massachusetts", founded: "2012", industry: "AI & Machine Economies", description: "Value-Driven AI company accelerating AI from idea to impact", website: "https://www.datarobot.com", exited: false },
  { company: "Dry Powder", hq: "Missouri", founded: "2024", industry: "Future of Finance", description: "Your ERP's Financial Operating System", website: "https://www.drypowder.io", exited: true },
  { company: "Ebombo", hq: "Mexico City", founded: "2021", industry: "Programmable Workflows", description: "One stop shop for Human Resources", website: "https://www.ebombo.io", exited: false },
  { company: "Elate", hq: "Indiana", founded: "2019", industry: "Programmable Workflows", description: "Leading strategic planning and execution platform", website: "https://www.elate.app", exited: false },
  { company: "Ema", hq: "Texas", founded: "2019", industry: "AI & Machine Economies", description: "First agentic AI built for women, by women", website: "https://www.ema.co", exited: false },
  { company: "Eva", hq: "Tennessee", founded: "2015", industry: "Creative Economies", description: "Find vetted Entertainers in minutes", website: "https://www.eva.events", exited: false },
  { company: "Fireroad", hq: "Ohio", founded: "2023", industry: "Future of Finance", description: "Holding company that launches, invests in, and grows companies", website: "https://www.fireroad.com", exited: false },
  { company: "FirstIgnite", hq: "Michigan", founded: "2019", industry: "AI & Machine Economies", description: "AI software facilitating research institutions in connecting with companies", website: "https://www.firstignite.com", exited: true },
  { company: "Forecastr", hq: "Kentucky", founded: "2018", industry: "Future of Finance", description: "Out-of-the-box finance function for your business", website: "https://www.forecastr.co", exited: false },
  { company: "Freedom", hq: "Nevada", founded: "2017", industry: "Sustainable Platforms", description: "Building natural products that are effective and great smelling", website: "https://www.freedomdeodorant.com", exited: false },
  { company: "Fundrise", hq: "California", founded: "2010", industry: "Future of Finance", description: "Invest in private market assets like real estate and venture capital", website: "https://www.fundrise.com", exited: false },
  { company: "Gestalt", hq: "Texas", founded: "2023", industry: "Programmable Workflows", description: "Out-of-the-box data warehouse specifically for lenders", website: "https://www.gestalt.finance", exited: false },
  { company: "Good Mylk", hq: "California", founded: "2018", industry: "Sustainable Platforms", description: "Alt-mylk the way you would make it. No binders, fillers or oils.", website: "https://www.goodmylk.co", exited: false },
  { company: "Gooder AI", hq: "California", founded: "2023", industry: "AI & Machine Economies", description: "Maximize the value of machine learning by testing business performance", website: "https://www.gooder.ai", exited: false },
  { company: "GoSite", hq: "California", founded: "2013", industry: "Programmable Workflows", description: "All-in-one digital platform helping small businesses grow", website: "https://www.gosite.com", exited: false },
  { company: "GuideAI", hq: "California", founded: "2025", industry: "AI & Machine Economies", description: "Leading provider for compressing all customer interactions into voice", website: "https://www.guideai.com", exited: false },
  { company: "Haekka", hq: "Colorado", founded: "2020", industry: "Security Intelligence", description: "Connecting employees to security knowledge through Slack", website: "https://www.haekka.com", exited: false },
  { company: "Handle", hq: "Kentucky", founded: "2013", industry: "Next-Gen HealthTech", description: "Healthcare supply chain analytics and solutions platform", website: "https://www.handleglobal.com", exited: false },
  { company: "Hatch Apps", hq: "Washington DC", founded: "2015", industry: "Programmable Workflows", description: "No-code platform for teams to build and manage mobile apps", website: "https://www.hatchapps.com", exited: false },
  { company: "Healthy Roster", hq: "Ohio", founded: "2015", industry: "AI & Machine Economies", description: "Leading EMR & engagement platform for Athletic Trainers", website: "https://www.healthyroster.com", exited: true },
  { company: "Houski", hq: "Calgary", founded: "2021", industry: "AI & Machine Economies", description: "Largest open-access database of detailed property information on Earth", website: "https://www.houski.ca", exited: false },
  { company: "INTRVL", hq: "New York", founded: "2016", industry: "AI & Machine Economies", description: "Measurement firm building tools to optimize campaign impact", website: "https://www.intrvl.com", exited: false },
  { company: "Journeyfront", hq: "Utah", founded: "2016", industry: "Programmable Workflows", description: "Intelligent hiring suite designed to customize your hiring process", website: "https://www.journeyfront.com", exited: false },
  { company: "Kartel", hq: "California", founded: "2024", industry: "AI & Machine Economies", description: "Platform to discover and book AI-powered creatives", website: "https://www.kartel.ai", exited: false },
  { company: "Kigui", hq: "Mexico City", founded: "2020", industry: "Sustainable Platforms", description: "App-based platform offering cashback rewards for grocery products", website: "https://www.kigui.com", exited: false },
  { company: "Kommu", hq: "California", founded: "2021", industry: "Creative Economies", description: "Trust-based home-sharing and travel network", website: "https://www.kommu.com", exited: false },
  { company: "Langar Holdings", hq: "California", founded: "2021", industry: "Next-Gen HealthTech", description: "Next-gen asset management company for HealthTech investing", website: "https://www.langarholdings.com", exited: false },
  { company: "Letterhead", hq: "Florida", founded: "2020", industry: "Programmable Workflows", description: "Automated newsletters that engage readers and increase revenue", website: "https://tryletterhead.com", exited: false },
  { company: "MASV", hq: "Ottawa", founded: "2019", industry: "AI & Machine Economies", description: "Secure cloud software to quickly transfer heavy media files worldwide", website: "https://www.massive.io", exited: false },
  { company: "Medicaidsoft", hq: "Utah", founded: "2022", industry: "Programmable Workflows", description: "Medicaid Applications Made Easy for Professionals", website: "https://www.medicaidsoft.com", exited: false },
  { company: "Narratize", hq: "Kentucky", founded: "2022", industry: "AI & Machine Economies", description: "Generative AI co-author distilling complex insights into convincing content", website: "https://www.narratize.com", exited: false },
  { company: "Native AI", hq: "New York", founded: "2018", industry: "AI & Machine Economies", description: "Always-on market intelligence platform for businesses", website: "https://www.native.ai", exited: false },
  { company: "Neon Wild", hq: "New York", founded: "2022", industry: "Modern Consumer Systems", description: "Next-generation personalized story platform for families", website: "https://www.neonwild.com", exited: false },
  { company: "Neopenda", hq: "Illinois", founded: "2015", industry: "Next-Gen HealthTech", description: "Innovating needs-based medical technologies for emerging markets", website: "https://www.neopenda.com", exited: false },
  { company: "Nok Recommerce", hq: "Colorado", founded: "2019", industry: "Modern Consumer Systems", description: "Unified Reverse Logistics & Recommerce on 1 Platform", website: "https://www.nokrecommerce.com", exited: false },
  { company: "Nuro", hq: "California", founded: "2016", industry: "AI & Machine Economies", description: "On a mission to better everyday life through robotics", website: "https://www.nuro.ai", exited: false },
  { company: "OBAI", hq: "Ohio", founded: "2023", industry: "Modern Consumer Systems", description: "Revolutionizing Catastrophic Claims with Precision & Collaboration", website: "https://www.obai.com", exited: false },
  { company: "Omnee", hq: "Saskatchewan", founded: "2020", industry: "Modern Consumer Systems", description: "Helping you understand and take care of your most valuable asset", website: "https://www.omnee.com", exited: false },
  { company: "Opstart", hq: "Indiana", founded: "2020", industry: "Future of Finance", description: "Finance function as-a-service", website: "https://www.opstart.ca", exited: false },
  { company: "Ottonomy", hq: "California", founded: "2020", industry: "AI & Machine Economies", description: "Level 4 autonomous delivery robots", website: "https://www.ottonomy.io", exited: false },
  { company: "Out of Office", hq: "Illinois", founded: "2020", industry: "Modern Consumer Systems", description: "Helping people plan getaways with travel tips from people they trust", website: "https://www.outofoffice.com", exited: false },
  { company: "Outlier", hq: "Texas", founded: "2020", industry: "Future of Finance", description: "Sports-betting super app", website: "https://www.outlier.com", exited: false },
  { company: "Proximity", hq: "Ohio", founded: "2024", industry: "Programmable Workflows", description: "Disrupting the parking app industry", website: "https://www.proximityparking.com", exited: false },
  { company: "Parrot Finance", hq: "California", founded: "2021", industry: "Future of Finance", description: "Access & mimic portfolios of professional funds and experts", website: "https://www.parrotfinance.com", exited: false },
  { company: "Passage", hq: "Michigan", founded: "2014", industry: "Creative Economies", description: "All-in-one mobile box office technology for ticket and merchandise sales", website: "https://www.passage.com", exited: false },
  { company: "Pavewise", hq: "North Dakota", founded: "2023", industry: "Programmable Workflows", description: "Empowering Construction Industry with Automated Data Solutions", website: "https://www.pavewise.com", exited: false },
  { company: "Petal", hq: "Texas", founded: "2019", industry: "Sustainable Platforms", description: "Stylish and sustainable personal care products delivered to your door", website: "https://www.petalcare.com", exited: false },
  { company: "Purecode", hq: "Texas", founded: "2021", industry: "AI & Machine Economies", description: "AI-generated UI on demand", website: "https://www.purecode.ai", exited: false },
  { company: "Qooper", hq: "Illinois", founded: "2018", industry: "Programmable Workflows", description: "Run Impactful Mentoring Programs with the Best Mentoring Software", website: "https://www.qooper.io", exited: false },
  { company: "Quiver Quantitative", hq: "Wisconsin", founded: "2020", industry: "Future of Finance", description: "Online alternative stock market data platform for investors", website: "https://www.quiverquant.com", exited: false },
  { company: "Qwyn AI", hq: "Indiana", founded: "2024", industry: "AI & Machine Economies", description: "Helping Life Sciences organizations streamline Manufacturing & Quality processes", website: "https://www.qwyn.ai", exited: false },
  { company: "Ranked", hq: "California", founded: "2019", industry: "Creative Economies", description: "Enabling Anyone to Promote Your Brand at Scale", website: "https://www.ranked.ai", exited: false },
  { company: "ReadySet Surgical", hq: "Ohio", founded: "2014", industry: "Next-Gen HealthTech", description: "Digital inventory and logistic management solution", website: "https://www.readysetsurgical.com", exited: false },
  { company: "Realm Foods", hq: "New York", founded: "2018", industry: "Sustainable Platforms", description: "Zero-waste food company with superfood smoothies", website: "https://www.realmfoods.com", exited: false },
  { company: "Rescription", hq: "Idaho", founded: "2021", industry: "Next-Gen HealthTech", description: "Replaces your PBM with 100% of all prescription drugs at the lowest price", website: "https://www.rescription.com", exited: false },
  { company: "Revnest", hq: "Idaho", founded: "2023", industry: "Programmable Workflows", description: "Public real estate marketplace for buying and selling vacation rentals", website: "https://www.revnest.com", exited: false },
  { company: "Science on Call", hq: "Illinois", founded: "2020", industry: "Programmable Workflows", description: "24/7 subscription-based tech support platform for restaurants", website: "https://www.scienceoncall.com", exited: false },
  { company: "Scription", hq: "Alberta", founded: "2020", industry: "AI & Machine Economies", description: "End-to-end solution for pricing, selling, and managing subscription maintenance plans", website: "https://www.scription.com", exited: false },
  { company: "Serpa Cloud", hq: "Mexico City", founded: "2023", industry: "AI & Machine Economies", description: "Making the internet faster through decentralized cloud computing", website: "https://www.serpacloud.com", exited: false },
  { company: "Shadowscape", hq: "Idaho", founded: "2019", industry: "Security Intelligence", description: "Intelligence driven cybersecurity services, training and analytics", website: "https://www.shadowscape.io", exited: false },
  { company: "SmartRIA", hq: "Tennessee", founded: "2011", industry: "Future of Finance", description: "Cloud-based software for compliance consultants and investment advisors", website: "https://www.smartria.com", exited: false },
  { company: "Snoots", hq: "England", founded: "2022", industry: "Next-Gen HealthTech", description: "Unlimited Primary Vet Care for one low monthly subscription", website: "https://www.snoots.vet", exited: false },
  { company: "SoftDrive", hq: "Ontario", founded: "2019", industry: "Programmable Workflows", description: "Powerful Virtual Desktops designed for simplicity", website: "https://www.softdrive.co", exited: false },
  { company: "Stacklist", hq: "Georgia", founded: "2024", industry: "Modern Consumer Systems", description: "Organize lists of your favorite things and share them with family and friends", website: "https://www.stacklist.app", exited: false },
  { company: "Stagetime", hq: "Utah", founded: "2021", industry: "Creative Economies", description: "The performing arts hub for collaborators and talent", website: "https://www.stagetime.com", exited: false },
  { company: "Steadi", hq: "Illinois", founded: "2025", industry: "Programmable Workflows", description: "AI-enabled freight spend and workflow platform that detects cost slippage and triggers automated actions to keep logistics budgets steady", website: "https://steadi.ai", exited: false },
  { company: "SupportPay", hq: "North Carolina", founded: "2011", industry: "Future of Finance", description: "The ultimate system for financial caregiving", website: "https://www.supportpay.com", exited: false },
  { company: "SureImpact", hq: "Ohio", founded: "2018", industry: "Programmable Workflows", description: "Cloud-based software to manage, measure and communicate social impact", website: "https://www.sureimpact.com", exited: false },
  { company: "Tcare", hq: "Missouri", founded: "2014", industry: "Next-Gen HealthTech", description: "Supporting caregivers through the complexities of caregiving", website: "https://www.tcare.ai", exited: false },
  { company: "The Nonsense Company", hq: "Utah", founded: "2022", industry: "AI & Machine Economies", description: "Learn a new language from the movies you love using AI", website: "https://www.nonsense.com", exited: false },
  { company: "ThinkRisk", hq: "New Jersey", founded: "2019", industry: "Future of Finance", description: "Making risk management autonomous for finance and audit", website: "https://www.thinkrisk.ai", exited: false },
  { company: "TonDone", hq: "Ohio", founded: "2020", industry: "Programmable Workflows", description: "Amazingly simple building and facility service software", website: "https://www.tondone.com", exited: false },
  { company: "Translator", hq: "Pennsylvania", founded: "2016", industry: "Programmable Workflows", description: "Live Learning Platform with Train-the-Trainer as a Service", website: "https://www.translator.io", exited: false },
  { company: "Unbox The Dress", hq: "North Carolina", founded: "2017", industry: "Creative Economies", description: "D2C innovator providing wedding dress upcycling services", website: "https://www.unboxthedress.com", exited: false },
  { company: "Venture360", hq: "Missouri", founded: "2014", industry: "Future of Finance", description: "Delivering technology and services to power the Venture Capital Industry", website: "https://www.venture360.co", exited: false },
  { company: "Visible", hq: "Illinois", founded: "2016", industry: "Future of Finance", description: "One Platform to Elevate Investor Relationships", website: "https://www.visible.vc", exited: false },
  { company: "Volato", hq: "Georgia", founded: "2021", industry: "Modern Consumer Systems", description: "The modern way to experience private aviation (NYSE: SOAR)", website: "https://www.volato.com", exited: false },
  { company: "Warp World", hq: "Illinois", founded: "2015", industry: "Creative Economies", description: "Interactive tools to enhance Video Game and Live Content Creation", website: "https://www.warp.world", exited: false },
  { company: "Whipz", hq: "Missouri", founded: "2022", industry: "Modern Consumer Systems", description: "Digital retailer for affordable transportation", website: "https://www.whipz.com", exited: false },
  { company: "Worklyfe", hq: "Utah", founded: "2021", industry: "Programmable Workflows", description: "Employee Inspiration Software for incentives, bonuses, and recognition", website: "https://www.worklyfe.com", exited: false },
  { company: "Xylo", hq: "Minnesota", founded: "2023", industry: "AI & Machine Economies", description: "Real-time customer insights like NPS, CSAT, and sentiment. No surveys required.", website: "https://www.xylo.ai", exited: false },
]

const industries = [
  "All",
  "AI & Machine Economies",
  "Programmable Workflows", 
  "Future of Finance",
  "Modern Consumer Systems",
  "Next-Gen HealthTech",
  "Creative Economies",
  "Sustainable Platforms",
  "Security Intelligence",
]

// Using Connetic brand colors: teal #2aa4c1, green #3db688, lime #6ccf66, orange #e3a84e, blue #25517f
const industryColors: Record<string, string> = {
  "AI & Machine Economies": "bg-[#2aa4c1]/10 text-[#2aa4c1] border-[#2aa4c1]/20",
  "Programmable Workflows": "bg-[#25517f]/10 text-[#5b8bbf] border-[#25517f]/20",
  "Future of Finance": "bg-[#e3a84e]/10 text-[#e3a84e] border-[#e3a84e]/20",
  "Modern Consumer Systems": "bg-[#a2ce5d]/10 text-[#a2ce5d] border-[#a2ce5d]/20",
  "Next-Gen HealthTech": "bg-[#3db688]/10 text-[#3db688] border-[#3db688]/20",
  "Creative Economies": "bg-[#6ccf66]/10 text-[#6ccf66] border-[#6ccf66]/20",
  "Sustainable Platforms": "bg-[#2aa4c1]/10 text-[#2aa4c1] border-[#2aa4c1]/20",
  "Security Intelligence": "bg-[#e3a84e]/10 text-[#e3a84e] border-[#e3a84e]/20",
}

export default function PortfolioPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedIndustry, setSelectedIndustry] = useState("All")

  const filteredCompanies = useMemo(() => {
    return portfolioCompanies.filter((company) => {
      const matchesSearch = 
        company.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        company.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        company.hq.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchesIndustry = selectedIndustry === "All" || company.industry === selectedIndustry
      
      return matchesSearch && matchesIndustry
    })
  }, [searchQuery, selectedIndustry])

  const industryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: portfolioCompanies.length }
    portfolioCompanies.forEach((company) => {
      counts[company.industry] = (counts[company.industry] || 0) + 1
    })
    return counts
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link 
              href="/" 
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <a
              href="https://www.wendal.io/invite/connetic"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium bg-primary text-primary-foreground px-5 py-2.5 rounded-full hover:bg-primary/90 transition-colors"
              style={{color: "white"}}
            >
              Apply for Funding
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-32 pb-16 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-mono text-primary mb-4">PORTFOLIO</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-balance">
              100+ Companies
              <span className="block text-muted-foreground">Building the Future</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl leading-relaxed">
              We back exceptional founders across sectors who leverage technology to solve meaningful problems. 
              From AI and fintech to healthcare and sustainability.
            </p>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-5 gap-6">
            {[
              { label: "Founders Assessed", value: "25,000" },
              { label: "Outcome Data Points", value: "4,000+" },
              { label: "Years of AI Training", value: "7" },
              { label: "States Funded", value: "34" },
              { label: "More Diverse Than VC Avg", value: "8x" },
            ].map((stat) => (
              <div key={stat.label} className="p-6 rounded-2xl bg-muted/30 border border-border/50">
                <div className="text-3xl font-medium text-foreground">{stat.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-16 z-40 bg-background/95 backdrop-blur-lg border-y border-border/40 py-6">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col gap-4">
            {/* Search */}
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search companies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-muted/50 border-border/50"
              />
            </div>

            {/* Industry Filter */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Filter className="w-4 h-4" />
                <span>Industries</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {industries.map((industry) => (
                  <button
                    key={industry}
                    onClick={() => setSelectedIndustry(industry)}
                    className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${
                      selectedIndustry === industry
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-muted/30 text-muted-foreground border-border/50 hover:text-foreground hover:border-border"
                    }`}
                  >
                    {industry} ({industryCounts[industry] || 0})
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Companies Grid */}
      <section className="py-12 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 text-sm text-muted-foreground">
            Showing {filteredCompanies.length} of {portfolioCompanies.length} companies
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCompanies.map((company) => (
              <a
                key={company.company}
                href={company.website || undefined}
                target={company.website ? "_blank" : undefined}
                rel={company.website ? "noopener noreferrer" : undefined}
                className={`group relative p-6 rounded-2xl border bg-muted/20 border-border/50 hover:bg-muted/40 transition-all duration-300 hover:border-primary/50 no-underline block ${company.website ? "cursor-pointer" : "cursor-default"}`}
              >
                {/* Company Name & Exit Badge */}
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-xl font-medium text-foreground group-hover:text-primary transition-colors">
                    {company.company}
                  </h3>
                  {company.exited && (
                    <span className="px-2 py-0.5 text-xs font-medium bg-[#3db688]/20 text-[#3db688] rounded-full shrink-0">
                      Exited
                    </span>
                  )}
                </div>

                {/* Industry Tag */}
                <div className="mt-3">
                  <span className={`inline-flex px-2.5 py-1 text-xs font-medium rounded-full border ${industryColors[company.industry] || "bg-muted text-muted-foreground border-border"}`}>
                    {company.industry}
                  </span>
                </div>

                {/* Description */}
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed line-clamp-2">
                  {company.description}
                </p>

                {/* Meta */}
                <div className="mt-4 pt-4 border-t border-border/30 flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {company.hq}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {company.founded}
                  </span>
                </div>

                {/* Hover Arrow */}
                {company.website && (
                  <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ExternalLink className="w-4 h-4 text-primary" />
                  </div>
                )}
              </a>
            ))}
          </div>

          {filteredCompanies.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground">No companies match your search criteria.</p>
              <button
                onClick={() => {
                  setSearchQuery("")
                  setSelectedIndustry("All")
                }}
                className="mt-4 text-sm text-primary hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 lg:px-8 border-t border-border/40">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-medium">
            Join 100+ companies in our portfolio
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Submit your pitch to Wendal, our AI analyst. Get data-driven feedback within 48 hours.
          </p>
          <a
            href="https://www.wendal.io/invite/connetic"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium hover:bg-primary/90 transition-colors"
            style={{color: "white"}}
          >
            Apply for Funding
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 lg:px-8 border-t border-border/40">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4">
          <Link href="/" className="text-lg font-medium tracking-tight">
            Connetic<span className="text-primary">.</span>
          </Link>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Connetic Ventures. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
