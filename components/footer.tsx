'use client'
import Link from "next/link"
import Image from "next/image"
import { Twitter, Linkedin } from "lucide-react"
import {useEffect} from "react"

const navigation = {
  main: [
    { name: "About", href: "#about" },
    { name: "Thesis", href: "#thesis" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Team", href: "#team" },
  ],
  resources: [
    { name: "How It Works", href: "/how-it-works" },
    { name: "Wendal", href: "/wendal" },
    { name: "Insights", href: "/insights" },
    { name: "Portfolio", href: "/portfolio" },
  ],
  legal: [
    { name: "Terms", href: "#" },
    { name: "Privacy", href: "#" },
    { name: "Disclosures", href: "#" },
  ],
  social: [
    { name: "Twitter", href: "https://twitter.com/conneticVC", icon: Twitter },
    { name: "LinkedIn", href: "https://www.linkedin.com/company/connetic-ventures", icon: Linkedin },
  ],
}


export function Footer() {

  return (
    <footer className="bg-card border-t border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Logo and description */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center mb-4 no-underline">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/connetic%20logo%20white-2zAJgBlnVNh7EqNcYQjIOlGAWI9KOV.png"
                alt="Connetic Ventures"
                width={160}
                height={40}
                className="h-8 w-auto"
              />
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs mb-6">
              A research-driven venture capital firm backing exceptional founders from the earliest stages.
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              {navigation.social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="w-9 h-9 rounded-full border border-border flex items-center justify-center hover:border-accent/50 hover:bg-accent/10 transition-all"
                >
                  <span className="sr-only">{item.name}</span>
                  <item.icon className="w-4 h-4 text-muted-foreground" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation columns */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">
              Navigate
            </h3>
            <ul className="space-y-3">
              {navigation.main.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors no-underline"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">
              Resources
            </h3>
            <ul className="space-y-3">
              {navigation.resources.map((item) => (
                <li key={item.name}>
                  {item.href === "/insights" ? (
                    <a
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors no-underline"
                    >
                      {item.name}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors no-underline"
                    >
                      {item.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">
              Legal
            </h3>
            <ul className="space-y-3">
              {navigation.legal.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors no-underline"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Connetic RIA LLC. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Covington, KY
          </p>
        </div>
      </div>
    </footer>
  )
}
