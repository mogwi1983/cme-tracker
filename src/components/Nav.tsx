'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/anneliese', label: 'Anneliese', color: 'coral' },
  { href: '/harrison', label: 'Harrison', color: 'teal' },
  { href: '/adelyn', label: 'Adelyn', color: 'sunny' },
]

export default function Nav() {
  const pathname = usePathname()

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b-2 border-rodriguez-mint/30 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link 
            href="/" 
            className="font-display text-xl sm:text-2xl font-bold text-rodriguez-coral hover:text-rodriguez-mint transition-colors"
          >
            🏠 Rodriguez Kids
          </Link>
          
          <div className="flex items-center gap-2 sm:gap-4">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              const isKidLink = link.href !== '/'
              
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 rounded-xl font-semibold text-sm sm:text-base transition-all ${
                    isActive ? 'bg-rodriguez-coral text-white shadow-md' :
                    link.href === '/anneliese' ? 'bg-rodriguez-coral/20 text-rodriguez-coral hover:bg-rodriguez-coral/40' :
                    link.href === '/harrison' ? 'bg-rodriguez-teal/20 text-rodriguez-teal hover:bg-rodriguez-teal/40' :
                    link.href === '/adelyn' ? 'bg-amber-200/80 text-amber-700 hover:bg-amber-300/80' :
                    'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}
