'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import LanguageSwitcher from './LanguageSwitcher'
import TimezoneDisplay from './TimezoneDisplay'
import DarkModeToggle from './DarkModeToggle'
import SearchBar from './SearchBar'

export default function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/matches', label: 'Matches' },
    { href: '/predictions', label: 'Predictions' },
    { href: '/news', label: 'News' },
    { href: '/about', label: 'About' },
    { href: '/faq', label: 'FAQ' },
  ]

  return (
    <header className="glass sticky top-0 z-50 border-b border-border-default backdrop-blur-xl">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3 group">
            <span className="text-3xl group-hover:scale-110 transition-transform">🏏</span>
            <div>
              <span className="text-2xl font-heading font-extrabold text-text-white block">
                Cricket AI
              </span>
              <span className="text-xs text-text-muted font-mono">
                Worldwide Predictions
              </span>
            </div>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`${
                  pathname === link.href
                    ? 'text-premium-blue font-semibold border-b-2 border-premium-blue'
                    : 'text-text-muted hover:text-premium-blue'
                } transition-all duration-300 pb-1 relative group`}
              >
                {link.label}
                {pathname === link.href && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-primary"></span>
                )}
              </Link>
            ))}
            <Link
              href="/matches"
              className="bg-premium-blue text-white font-heading font-extrabold px-6 py-2 rounded-lg transition-all duration-300 hover:scale-105 shadow-premium"
            >
              View Matches
            </Link>
            <LanguageSwitcher />
            <TimezoneDisplay />
            <DarkModeToggle />
          </nav>
          
          {/* Search Bar - Desktop */}
          <div className="hidden lg:block mt-4">
            <SearchBar />
          </div>

          {/* Mobile Menu Button (Hamburger) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden glass border border-border-default px-3 py-2 rounded-lg text-premium-blue hover:text-premium-violet hover:border-premium-blue transition-smooth active:scale-95"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            <div className="flex flex-col gap-1.5 w-6">
              <span 
                className={`h-0.5 bg-current transition-smooth ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}
              ></span>
              <span 
                className={`h-0.5 bg-current transition-smooth ${mobileMenuOpen ? 'opacity-0' : ''}`}
              ></span>
              <span 
                className={`h-0.5 bg-current transition-smooth ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}
              ></span>
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4 border-t border-neon-blue/20 pt-4 animate-slide-up">
            {/* Mobile Search */}
            <div className="mb-4">
              <SearchBar placeholder="Search..." />
            </div>
            
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`${
                    pathname === link.href
                      ? 'text-premium-blue font-semibold glass-strong'
                      : 'text-text-muted'
                  } py-3 px-4 rounded-lg glass hover:bg-premium-blue/10 transition-all duration-300`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            
            <div className="mt-4 pt-4 border-t border-neon-blue/20 flex items-center justify-between">
              <LanguageSwitcher />
              <DarkModeToggle />
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}

