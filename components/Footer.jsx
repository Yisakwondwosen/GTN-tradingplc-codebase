import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-gtn-teal text-gray-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo and Tagline */}
          <div className="text-center md:text-left">
            <div className="relative h-16 w-48 mb-4">
              <Image
                src="/assets/gtn-logo-header.png"
                alt="GTN Trading PLC"
                fill
                className="object-contain"
              />
            </div>
            <p className="text-gtn-accent text-sm font-heading mt-1">Solutions Beyond Boundaries.</p>
          </div>

          {/* Contact - Minimal */}
          <div className="flex flex-col md:flex-row items-center gap-4 text-sm font-body">
            <a href="tel:0982658786" className="hover:text-gtn-accent transition-colors flex items-center">
              <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              0982658786
            </a>
            <span className="hidden md:inline text-gray-500">|</span>
            <div className="flex items-center">
              <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              info@gtntradingplc.com
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-6 pt-6 flex flex-col md:flex-row justify-between items-center text-xs font-body text-gray-400">
          <p>&copy; 2025 GTN Trading PLC. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/" className="hover:text-gtn-accent transition-colors">Home</Link>
            <Link href="/about" className="hover:text-gtn-accent transition-colors">About</Link>
            <Link href="/services" className="hover:text-gtn-accent transition-colors">Services</Link>
            <Link href="/partners" className="hover:text-gtn-accent transition-colors">Partners</Link>
            <Link href="/contact" className="hover:text-gtn-accent transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
