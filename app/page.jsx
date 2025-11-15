import Link from 'next/link'
import Image from 'next/image'
import AnimatedSection from '@/components/AnimatedSection'

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <AnimatedSection animation="fade" delay={0}>
      <section className="relative min-h-screen flex items-center justify-center bg-gtn-teal py-12 lg:py-0">
        <div className="absolute inset-0 bg-black opacity-70"></div>
        <Image
          src="/gtn-hero.png"
          alt="GTN Trading hero"
          fill
          sizes="100vw"
          className="object-cover -z-10"
          priority
        />
        <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full h-full">
          <div className="flex flex-col lg:flex-row items-end justify-center gap-8 lg:gap-12 h-full">
            {/* Text Content */}
            <div className="text-center lg:text-left lg:flex-1 mb-8 lg:mb-16">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-4">
                GTN TRADING PLC
              </h1>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-gtn-accent mb-8">
                Solutions Beyond Boundaries.
              </h2>
              <p className="text-xl sm:text-2xl text-white mb-10 font-light">
                A dynamic multi-sector company delivering excellence in Import/Export, Advertising, and Event Organizing
              </p>
              <Link
                href="/sectors"
                className="inline-block bg-gtn-accent text-gtn-teal px-8 py-4 rounded-lg text-lg font-bold hover:bg-opacity-90 transition-all duration-200 shadow-lg"
              >
                Explore Our Services
              </Link>
              
              {/* Basquiat-style Arrow */}
              <div className="mt-12 flex justify-center lg:justify-start">
                <svg width="120" height="80" viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="animate-bounce">
                  <path d="M60 5 L62 25 L58 25 Z M60 25 L60 55 M60 55 L45 65 M60 55 L75 65 M58 30 L62 30 M58 40 L62 40 M58 50 L62 50" 
                    stroke="#FFC300" 
                    strokeWidth="4" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                    style={{ filter: 'drop-shadow(2px 2px 0px rgba(0,0,0,0.3))' }}
                  />
                  <path d="M55 15 L50 20 M65 15 L70 20 M52 35 L47 40 M68 35 L73 40" 
                    stroke="#FFC300" 
                    strokeWidth="3" 
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                </svg>
              </div>
            </div>
            
            {/* Hero Image */}
            <div className="flex-shrink-0 relative">
              <Image
                src="/gtn-hero.png"
                alt="GTN Trading"
                width={520}
                height={1076}
                className="rounded-lg shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </section>
      </AnimatedSection>

      {/* Our Sectors Overview */}
      <AnimatedSection animation="fade-up" delay={100}>
      <section className="py-20 bg-gtn-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gtn-teal mb-4">Our Sectors</h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              We deliver comprehensive solutions across multiple industries, building partnerships that transcend boundaries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Import & Export Card */}
            <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-gtn-accent rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-gtn-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gtn-teal mb-4 text-center">Import & Export</h3>
              <p className="text-gray-600 text-center mb-6">
                Global trade solutions connecting markets across continents. We specialize in efficient logistics and seamless international commerce.
              </p>
              <div className="text-center">
                <Link href="/sectors#import-export" className="text-gtn-teal font-semibold hover:text-gtn-accent transition-colors">
                  Learn More →
                </Link>
              </div>
            </div>

            {/* Advertising Card */}
            <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-gtn-accent rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-gtn-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gtn-teal mb-4 text-center">Advertising</h3>
              <p className="text-gray-600 text-center mb-6">
                Creative campaigns that amplify your brand voice. From strategy to execution, we deliver impactful advertising solutions.
              </p>
              <div className="text-center">
                <Link href="/sectors#advertising" className="text-gtn-teal font-semibold hover:text-gtn-accent transition-colors">
                  Learn More →
                </Link>
              </div>
            </div>

            {/* Event Organizing Card */}
            <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-gtn-accent rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-gtn-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gtn-teal mb-4 text-center">Event Organizing</h3>
              <p className="text-gray-600 text-center mb-6">
                Memorable experiences crafted with precision. From corporate conferences to cultural celebrations, we bring visions to life.
              </p>
              <div className="text-center">
                <Link href="/sectors#events" className="text-gtn-teal font-semibold hover:text-gtn-accent transition-colors">
                  Learn More →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      </AnimatedSection>

      {/* About Us Teaser */}
      <AnimatedSection animation="fade-up" delay={100}>
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 lg:h-full min-h-[400px]">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070"
                alt="Collaborative team working together"
                fill
                className="object-cover rounded-lg shadow-xl"
              />
            </div>
            <div>
              <h3 className="text-4xl font-bold text-gtn-teal mb-6">Founded on a Vision of Unity</h3>
              <p className="text-lg text-gray-700 mb-6">
                GTN Trading PLC was founded by three visionary sisters who transformed their shared dream into a thriving multi-sector enterprise. Our journey began with a simple yet powerful belief: that collaboration, integrity, and innovation can create solutions that transcend traditional boundaries.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                Today, we stand as a testament to what unity and determination can achieve. From global trade to creative campaigns and unforgettable events, we bring excellence to every endeavor.
              </p>
              <p className="text-lg text-gray-700 mb-8">
                Our family-founded roots inform our approach to business—building lasting relationships, maintaining unwavering integrity, and delivering holistic solutions that empower our partners to succeed.
              </p>
              <Link
                href="/about"
                className="inline-block bg-gtn-teal text-white px-8 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-200"
              >
                Learn More About Us
              </Link>
            </div>
          </div>
        </div>
      </section>
      </AnimatedSection>

      {/* Brand Values Section */}
      <AnimatedSection animation="fade-up" delay={100}>
      <section className="py-20 bg-gtn-teal">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Our Core Values</h2>
            <p className="text-lg text-gtn-cream max-w-2xl mx-auto">
              The principles that guide every decision we make and every partnership we build.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Unity & Collaboration */}
            <div className="text-center">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-gtn-accent rounded-full flex items-center justify-center">
                  <svg className="w-10 h-10 text-gtn-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
              </div>
              <h4 className="text-xl font-semibold text-white mb-3">Unity & Collaboration</h4>
              <p className="text-gtn-cream">
                Built on sisterhood, we foster partnerships that create lasting success through teamwork and shared vision.
              </p>
            </div>

            {/* Integrity & Trust */}
            <div className="text-center">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-gtn-accent rounded-full flex items-center justify-center">
                  <svg className="w-10 h-10 text-gtn-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
              </div>
              <h4 className="text-xl font-semibold text-white mb-3">Integrity & Trust</h4>
              <p className="text-gtn-cream">
                Transparency and ethical conduct are the foundation of every relationship we build with our clients and partners.
              </p>
            </div>

            {/* Excellence & Quality */}
            <div className="text-center">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-gtn-accent rounded-full flex items-center justify-center">
                  <svg className="w-10 h-10 text-gtn-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
              </div>
              <h4 className="text-xl font-semibold text-white mb-3">Excellence & Quality</h4>
              <p className="text-gtn-cream">
                We are committed to delivering exceptional results that exceed expectations in every project and partnership.
              </p>
            </div>

            {/* Innovation & Growth */}
            <div className="text-center">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-gtn-accent rounded-full flex items-center justify-center">
                  <svg className="w-10 h-10 text-gtn-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
              </div>
              <h4 className="text-xl font-semibold text-white mb-3">Innovation & Growth</h4>
              <p className="text-gtn-cream">
                We embrace change and continuously evolve, exploring new opportunities to serve our clients better.
              </p>
            </div>
          </div>
        </div>
      </section>
      </AnimatedSection>

      {/* Final CTA Section */}
      <AnimatedSection animation="scale" delay={100}>
      <section className="py-20 bg-gtn-cream">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gtn-teal mb-6">Let&apos;s Build Together</h2>
          <p className="text-xl text-gray-700 mb-8">
            Ready to explore how we can create solutions beyond boundaries for your business? We&apos;re here to listen, collaborate, and deliver excellence.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-gtn-accent text-gtn-teal px-10 py-4 rounded-lg text-lg font-bold hover:bg-opacity-90 transition-all duration-200 shadow-lg"
          >
            Contact Us
          </Link>
        </div>
      </section>
      </AnimatedSection>
    </div>
  )
}
