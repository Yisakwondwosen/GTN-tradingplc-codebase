import Image from 'next/image'
import AnimatedSection from '@/components/AnimatedSection'

export const metadata = {
  title: 'About Us - GTN Trading PLC',
  description: 'Learn about GTN Trading PLC, a dynamic multi-sector company founded by three visionary sisters.',
}

export default function AboutPage() {
  return (
    <div>
      {/* Hero Section */}
      <AnimatedSection animation="fade" delay={0}>
      <section className="relative py-24 bg-gtn-teal">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6">About GTN Trading</h1>
            <p className="text-xl text-gtn-cream max-w-3xl mx-auto">
              Built on a foundation of sisterhood, unity, and shared vision—delivering solutions that transcend boundaries.
            </p>
          </div>
        </div>
      </section>
      </AnimatedSection>

      {/* Our Story */}
      <AnimatedSection animation="fade-up" delay={100}>
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gtn-teal mb-6">Our Story</h2>
              <p className="text-lg text-gray-700 mb-6">
                GTN Trading PLC was born from the shared vision of three extraordinary sisters who believed that business could be both profitable and purposeful. What started as a dream around a family table has evolved into a dynamic multi-sector enterprise serving clients across continents.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                Our founders recognized that the traditional boundaries separating industries were often artificial. They envisioned a company that could seamlessly navigate multiple sectors—Import/Export, Advertising, and Event Organizing—delivering comprehensive solutions that address the full spectrum of client needs.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                The sisterhood at our core isn&apos;t just about family—it&apos;s about the collaborative spirit we bring to every partnership. We approach business relationships with the same care, trust, and commitment that define familial bonds.
              </p>
              <p className="text-lg text-gray-700">
                Today, GTN Trading stands as a testament to what can be achieved when vision meets execution, when innovation embraces integrity, and when excellence becomes the standard, not the exception.
              </p>
            </div>
            <div className="relative h-96 lg:h-full min-h-[500px]">
              <Image
                src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=2069"
                alt="Professional business women collaborating"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>
      </AnimatedSection>

      {/* Mission & Vision */}
      <AnimatedSection animation="fade-up" delay={100}>
      <section className="py-20 bg-gtn-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="bg-white rounded-lg shadow-xl p-8 lg:p-10">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gtn-accent rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-gtn-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-3xl font-bold text-gtn-teal">Our Mission</h3>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed">
                To deliver exceptional, holistic solutions across Import/Export, Advertising, and Event Organizing that empower our clients to achieve their goals. We are committed to building lasting partnerships founded on integrity, innovation, and excellence—creating value that extends beyond transactions to transform businesses and communities.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-white rounded-lg shadow-xl p-8 lg:p-10">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gtn-accent rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-gtn-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h3 className="text-3xl font-bold text-gtn-teal">Our Vision</h3>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed">
                To be recognized as the leading multi-sector enterprise in East Africa and beyond, renowned for our innovative approach, unwavering integrity, and ability to deliver solutions that transcend traditional boundaries. We envision a future where GTN Trading is synonymous with excellence, trust, and transformative partnerships.
              </p>
            </div>
          </div>
        </div>
      </section>
      </AnimatedSection>

      {/* Our Values - Detailed */}
      <AnimatedSection animation="fade-up" delay={100}>
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gtn-teal mb-4">Our Core Values</h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              These values are not just words on a page—they are the principles that guide every decision, every partnership, and every solution we deliver.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Unity & Collaboration */}
            <div className="bg-gtn-cream rounded-lg p-8">
              <div className="flex items-start mb-4">
                <div className="w-14 h-14 bg-gtn-accent rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <svg className="w-7 h-7 text-gtn-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-gtn-teal mb-3">Unity & Collaboration</h4>
                  <p className="text-gray-700 leading-relaxed">
                    Founded by three sisters, collaboration is in our DNA. We believe that the best solutions emerge when diverse perspectives unite toward a common goal. We foster teamwork internally and build partnerships externally that are rooted in mutual respect, open communication, and shared success.
                  </p>
                </div>
              </div>
            </div>

            {/* Integrity & Trust */}
            <div className="bg-gtn-cream rounded-lg p-8">
              <div className="flex items-start mb-4">
                <div className="w-14 h-14 bg-gtn-accent rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <svg className="w-7 h-7 text-gtn-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-gtn-teal mb-3">Integrity & Trust</h4>
                  <p className="text-gray-700 leading-relaxed">
                    Trust is the currency of lasting business relationships. We operate with complete transparency, ethical conduct, and unwavering honesty in every interaction. Our clients know they can rely on us to deliver on our promises and to act in their best interests, always.
                  </p>
                </div>
              </div>
            </div>

            {/* Excellence & Quality */}
            <div className="bg-gtn-cream rounded-lg p-8">
              <div className="flex items-start mb-4">
                <div className="w-14 h-14 bg-gtn-accent rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <svg className="w-7 h-7 text-gtn-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-gtn-teal mb-3">Excellence & Quality</h4>
                  <p className="text-gray-700 leading-relaxed">
                    Good enough is never enough. We pursue excellence in every aspect of our work—from the products we trade to the campaigns we create and the events we organize. Quality is not an add-on; it&apos;s the foundation of everything we do.
                  </p>
                </div>
              </div>
            </div>

            {/* Innovation & Growth */}
            <div className="bg-gtn-cream rounded-lg p-8">
              <div className="flex items-start mb-4">
                <div className="w-14 h-14 bg-gtn-accent rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <svg className="w-7 h-7 text-gtn-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-gtn-teal mb-3">Innovation & Growth</h4>
                  <p className="text-gray-700 leading-relaxed">
                    The business landscape is constantly evolving, and so are we. We embrace innovation, continuously seek new opportunities, and invest in learning and development. Growth isn&apos;t just about expanding our business—it&apos;s about evolving to serve our clients better.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection animation="scale" delay={100}>
      <section className="py-20 bg-gtn-teal">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Partner with Us?</h2>
          <p className="text-xl text-gtn-cream mb-8">
            Discover how our values translate into exceptional solutions for your business.
          </p>
          <a
            href="/contact"
            className="inline-block bg-gtn-accent text-gtn-teal px-10 py-4 rounded-lg text-lg font-bold hover:bg-opacity-90 transition-all duration-200 shadow-lg"
          >
            Get in Touch
          </a>
        </div>
      </section>
      </AnimatedSection>
    </div>
  )
}
