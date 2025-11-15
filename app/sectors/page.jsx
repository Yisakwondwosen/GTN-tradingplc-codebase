import Image from 'next/image'
import AnimatedSection from '@/components/AnimatedSection'

export const metadata = {
  title: 'Our Sectors - GTN Trading PLC',
  description: 'Explore our comprehensive services across Import/Export, Advertising, and Event Organizing.',
}

export default function SectorsPage() {
  return (
    <div>
      {/* Hero Section */}
      <AnimatedSection animation="fade" delay={0}>
      <section className="relative py-24 bg-gtn-teal">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6">Our Sectors</h1>
            <p className="text-xl text-gtn-cream max-w-3xl mx-auto">
              Comprehensive solutions across multiple industries, all delivered with the same commitment to excellence and innovation.
            </p>
          </div>
        </div>
      </section>
      </AnimatedSection>

      {/* Import & Export Section */}
      <AnimatedSection animation="fade-up" delay={100}>
      <section id="import-export" className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gtn-accent rounded-full flex items-center justify-center mr-4">
                  <svg className="w-8 h-8 text-gtn-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h2 className="text-4xl font-bold text-gtn-teal">Import & Export</h2>
              </div>
              <p className="text-lg text-gray-700 mb-6">
                In an increasingly interconnected world, efficient global trade is essential. GTN Trading specializes in facilitating seamless import and export operations that connect markets across continents.
              </p>
              <h3 className="text-2xl font-semibold text-gtn-teal mb-4">Our Services Include:</h3>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-gtn-accent mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>Global Logistics Solutions:</strong> End-to-end shipping, freight forwarding, and customs clearance services.</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-gtn-accent mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>Supply Chain Management:</strong> Optimized procurement and distribution networks.</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-gtn-accent mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>Market Research & Entry:</strong> Strategic insights to help you enter new international markets.</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-gtn-accent mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>Trade Compliance:</strong> Ensuring all operations meet international regulations and standards.</span>
                </li>
              </ul>
              <p className="text-gray-700">
                Whether you&apos;re looking to source products from abroad or expand your market reach internationally, our team provides the expertise and infrastructure to make global trade effortless.
              </p>
            </div>
            <div className="order-1 lg:order-2 relative h-96 lg:h-full min-h-[400px]">
              <Image
                src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070"
                alt="Global trade and logistics"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>
      </AnimatedSection>

      {/* Advertising Section */}
      <AnimatedSection animation="fade-up" delay={100}>
      <section id="advertising" className="py-20 bg-gtn-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 lg:h-full min-h-[400px]">
              <Image
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2074"
                alt="Creative advertising campaign"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover rounded-lg shadow-2xl"
              />
            </div>
            <div>
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gtn-accent rounded-full flex items-center justify-center mr-4">
                  <svg className="w-8 h-8 text-gtn-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                  </svg>
                </div>
                <h2 className="text-4xl font-bold text-gtn-teal">Advertising</h2>
              </div>
              <p className="text-lg text-gray-700 mb-6">
                In a crowded marketplace, your brand&apos;s voice must cut through the noise. Our advertising division creates compelling campaigns that capture attention, engage audiences, and drive measurable results.
              </p>
              <h3 className="text-2xl font-semibold text-gtn-teal mb-4">Our Services Include:</h3>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-gtn-accent mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>Brand Strategy & Positioning:</strong> Defining your unique value proposition and market positioning.</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-gtn-accent mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>Creative Campaign Development:</strong> From concept to execution, we craft campaigns that resonate.</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-gtn-accent mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>Digital & Traditional Media:</strong> Multi-channel campaigns leveraging social media, print, broadcast, and outdoor advertising.</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-gtn-accent mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>Content Creation:</strong> Professional copywriting, graphic design, and video production.</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-gtn-accent mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>Performance Analytics:</strong> Data-driven insights to optimize campaign effectiveness.</span>
                </li>
              </ul>
              <p className="text-gray-700">
                We don&apos;t just create advertisements—we build brand narratives that forge emotional connections and inspire action.
              </p>
            </div>
          </div>
        </div>
      </section>
      </AnimatedSection>

      {/* Event Organizing Section */}
      <AnimatedSection animation="fade-up" delay={100}>
      <section id="events" className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gtn-accent rounded-full flex items-center justify-center mr-4">
                  <svg className="w-8 h-8 text-gtn-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h2 className="text-4xl font-bold text-gtn-teal">Event Organizing</h2>
              </div>
              <p className="text-lg text-gray-700 mb-6">
                Memorable events don&apos;t happen by accident—they&apos;re meticulously planned and flawlessly executed. Our event organizing team transforms your vision into unforgettable experiences.
              </p>
              <h3 className="text-2xl font-semibold text-gtn-teal mb-4">Our Services Include:</h3>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-gtn-accent mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>Corporate Events:</strong> Conferences, seminars, product launches, and corporate retreats.</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-gtn-accent mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>Cultural Celebrations:</strong> Festivals, exhibitions, and community gatherings.</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-gtn-accent mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>Venue Selection & Management:</strong> Identifying and coordinating the perfect location for your event.</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-gtn-accent mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>Full-Service Coordination:</strong> Catering, entertainment, audio-visual production, and logistics management.</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-gtn-accent mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>Attendee Experience:</strong> Registration systems, guest services, and post-event follow-up.</span>
                </li>
              </ul>
              <p className="text-gray-700">
                From intimate gatherings to large-scale productions, we handle every detail with precision and creativity, ensuring your event achieves its objectives and leaves a lasting impression.
              </p>
            </div>
            <div className="order-1 lg:order-2 relative h-96 lg:h-full min-h-[400px]">
              <Image
                src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070"
                alt="Professional event organization"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>
      </AnimatedSection>

      {/* Other Ventures */}
      <AnimatedSection animation="fade-up" delay={100}>
      <section className="py-20 bg-gtn-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-gtn-accent rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-gtn-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
            </div>
            <h2 className="text-4xl font-bold text-gtn-teal mb-6">Other Innovative Ventures</h2>
            <p className="text-lg text-gray-700 mb-6">
              At GTN Trading, we&apos;re constantly exploring new opportunities to serve our clients better. Our entrepreneurial spirit drives us to identify emerging market needs and develop innovative solutions.
            </p>
            <p className="text-lg text-gray-700 mb-8">
              Whether it&apos;s consulting services, technology partnerships, or new business ventures, we approach every opportunity with the same values that have made us successful: integrity, innovation, and a commitment to excellence.
            </p>
            <a
              href="/contact"
              className="inline-block bg-gtn-teal text-white px-8 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-200"
            >
              Explore Partnership Opportunities
            </a>
          </div>
        </div>
      </section>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection animation="scale" delay={100}>
      <section className="py-20 bg-gtn-teal">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-gtn-cream mb-8">
            Let&apos;s discuss how our multi-sector expertise can create tailored solutions for your business needs.
          </p>
          <a
            href="/contact"
            className="inline-block bg-gtn-accent text-gtn-teal px-10 py-4 rounded-lg text-lg font-bold hover:bg-opacity-90 transition-all duration-200 shadow-lg"
          >
            Contact Our Team
          </a>
        </div>
      </section>
      </AnimatedSection>
    </div>
  )
}
