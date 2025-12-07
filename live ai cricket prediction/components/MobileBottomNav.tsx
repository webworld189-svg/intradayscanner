'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  { href: '/', label: 'Home', icon: '🏠' },
  { href: '/matches?filter=live', label: 'Live', icon: '🔴' },
  { href: '/predictions', label: 'AI', icon: '🤖' },
  { href: '/news', label: 'News', icon: '📰' },
  { href: '/admin/dashboard', label: 'Dashboard', icon: '📊' },
]

export default function MobileBottomNav() {
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/'
    }
    if (href.includes('?')) {
      const [basePath] = href.split('?')
      return pathname?.startsWith(basePath)
    }
    return pathname === href || pathname?.startsWith(href)
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden glass-strong border-t border-border-default backdrop-blur-xl safe-area-inset-bottom">
      <div className="flex items-center justify-around px-1 py-2">
        {navItems.map((item) => {
          const active = isActive(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                flex flex-col items-center justify-center space-y-1 px-2 py-2 rounded-lg transition-smooth relative min-w-[60px]
                ${
                  active
                    ? 'text-premium-blue bg-premium-blue/10'
                    : 'text-text-muted active:scale-95'
                }
              `}
            >
              <span className="text-xl md:text-2xl">{item.icon}</span>
              <span className="text-[10px] md:text-xs font-body font-semibold leading-tight text-center">
                {item.label}
              </span>
              {active && (
                <span className="absolute top-0 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-premium-blue rounded-b-full"></span>
              )}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

