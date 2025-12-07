'use client'

import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="glass-strong border-t border-neon-blue/20 mt-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-primary opacity-5"></div>
      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-white font-heading font-extrabold text-lg mb-4 flex items-center gradient-text">
              <span className="text-2xl mr-2">🏏</span>
              Cricket AI
            </h3>
            <p className="text-sm mb-4 text-gray-400 leading-relaxed">
              Your trusted source for AI-powered cricket predictions, match analysis, and live commentary covering worldwide cricket matches.
            </p>
            <div className="flex space-x-4">
              {[
                { icon: '📘', color: 'blue' },
                { icon: '🐦', color: 'blue' },
                { icon: '📷', color: 'purple' },
                { icon: '▶️', color: 'red' },
              ].map((social, i) => (
                <a
                  key={i}
                  href="#"
                  className="glass w-10 h-10 rounded-lg flex items-center justify-center text-xl hover:scale-110 hover:shadow-neon-blue transition-all duration-300 border border-neon-blue/20 hover:border-neon-blue"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-heading font-extrabold text-lg mb-4 neon-text-blue">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              {[
                { href: '/matches', label: 'All Matches' },
                { href: '/predictions', label: 'Predictions' },
                { href: '/news', label: 'Cricket News' },
                { href: '/about', label: 'About Us' },
                { href: '/faq', label: 'FAQ' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-neon-blue transition-all duration-300 hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-heading font-extrabold text-lg mb-4 neon-text-purple">Legal</h3>
            <ul className="space-y-3 text-sm">
              {[
                { href: '/privacy', label: 'Privacy Policy' },
                { href: '/terms', label: 'Terms of Service' },
                { href: '/cookie-policy', label: 'Cookie Policy' },
                { href: '/contact', label: 'Contact Us' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-neon-purple transition-all duration-300 hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-heading font-extrabold text-lg mb-4 gradient-text-success">Newsletter</h3>
            <p className="text-sm mb-4 text-gray-400">
              Get daily cricket predictions and match updates delivered to your inbox.
            </p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-lg glass border border-neon-blue/20 text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue focus:shadow-neon-blue transition-all duration-300 font-mono"
              />
              <button
                type="submit"
                className="w-full bg-gradient-success text-white font-heading font-extrabold py-3 px-4 rounded-lg transition-all duration-300 hover:scale-105 shadow-neon-green hover:shadow-glow-blue"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-neon-blue/20 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            <p className="text-gray-400 font-mono">
              © {currentYear} Cricket AI Prediction. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <span className="text-neon-blue font-mono text-xs">🌍 Worldwide</span>
              <span className="text-neon-purple font-mono text-xs">🤖 AI-Powered</span>
              <span className="text-neon-green font-mono text-xs">⚡ Real-Time</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

