"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useRef, useEffect } from "react"
import { Menu, X, ChevronDown } from "lucide-react"

const navigation = [
  { name: "How It Works", href: "/how-it-works" },
  { 
    name: "Wendal", 
    href: "/wendal",
    dropdown: [
      { name: "For Founders", href: "/wendal" },
      { name: "License Wendal", href: "/wendal/licensing" },
    ]
  },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Insights", href: "/insights" },
  { name: "Team", href: "/#team" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [wendalDropdownOpen, setWendalDropdownOpen] = useState(false)
  const [mobileWendalOpen, setMobileWendalOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setWendalDropdownOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <div className="flex lg:flex-1">
          <Link href="/" className="flex items-center">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2_Transparent_Image_tight%20%287%29-fTo521sc6JfP9VALCeAjSx13Q8XAyn.png"
              alt="Connetic Ventures - Accessible Venture Capital"
              width={280}
              height={100}
              className="h-12 w-auto"
              priority
            />
          </Link>
        </div>

        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex items-center justify-center p-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <span className="sr-only">Open main menu</span>
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        <div className="hidden lg:flex lg:gap-x-8">
          {navigation.map((item) => (
            item.dropdown ? (
              <div key={item.name} className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setWendalDropdownOpen(!wendalDropdownOpen)}
                  className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors no-underline"
                >
                  {item.name}
                  <ChevronDown className={`w-4 h-4 transition-transform ${wendalDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                {wendalDropdownOpen && (
                  <div className="absolute top-full left-0 mt-2 w-44 py-2 bg-background border border-border rounded-lg shadow-lg">
                    {item.dropdown.map((subItem) => (
                      subItem.href === "/wendal/licensing" ? (
                        <a
                          key={subItem.name}
                          href={subItem.href}
                          onClick={() => setWendalDropdownOpen(false)}
                          className="block px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors no-underline"
                        >
                          {subItem.name}
                        </a>
                      ) : (
                        <Link
                          key={subItem.name}
                          href={subItem.href}
                          onClick={() => setWendalDropdownOpen(false)}
                          className="block px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors no-underline"
                        >
                          {subItem.name}
                        </Link>
                      )
                    ))}
                  </div>
                )}
              </div>
            ) : item.href === "/insights" ? (
              <a
                key={item.name}
                href={item.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors no-underline"
              >
                {item.name}
              </a>
            ) : (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors no-underline"
              >
                {item.name}
              </Link>
            )
          ))}
        </div>

        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <a
            href="https://www.wendal.io/invite/connetic"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium bg-primary text-white px-5 py-2.5 rounded-full hover:bg-primary/90 transition-colors no-underline"
            style={{color: "white"}}
          >
            Apply for Funding
          </a>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-background border-b border-border">
          <div className="space-y-1 px-6 pb-4">
            {navigation.map((item) => (
              item.dropdown ? (
                <div key={item.name}>
                  <button
                    onClick={() => setMobileWendalOpen(!mobileWendalOpen)}
                    className="flex items-center justify-between w-full py-3 text-base text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.name}
                    <ChevronDown className={`w-4 h-4 transition-transform ${mobileWendalOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {mobileWendalOpen && (
                    <div className="pl-4 space-y-1">
                      {item.dropdown.map((subItem) => (
                        subItem.href === "/wendal/licensing" ? (
                          <a
                            key={subItem.name}
                            href={subItem.href}
                            onClick={() => {
                              setMobileMenuOpen(false)
                              setMobileWendalOpen(false)
                            }}
                            className="block py-2 text-sm text-muted-foreground hover:text-foreground transition-colors no-underline"
                          >
                            {subItem.name}
                          </a>
                        ) : (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            onClick={() => {
                              setMobileMenuOpen(false)
                              setMobileWendalOpen(false)
                            }}
                            className="block py-2 text-sm text-muted-foreground hover:text-foreground transition-colors no-underline"
                          >
                            {subItem.name}
                          </Link>
                        )
                      ))}
                    </div>
                  )}
                </div>
              ) : item.href === "/insights" ? (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-3 text-base text-muted-foreground hover:text-foreground transition-colors no-underline"
                >
                  {item.name}
                </a>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-3 text-base text-muted-foreground hover:text-foreground transition-colors no-underline"
                >
                  {item.name}
                </Link>
              )
            ))}
            <a
              href="https://www.wendal.io/invite/connetic"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-3 text-base font-medium text-white bg-primary px-4 rounded-full hover:bg-primary/90 transition-colors no-underline"
              style={{color: "white"}}
            >
              Apply for Funding
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
