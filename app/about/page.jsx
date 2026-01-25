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
        <section className="relative pt-32 pb-24 bg-gtn-teal overflow-hidden">
          {/* Abstract background shapes */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-gtn-accent/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">

            <h1 className="text-5xl sm:text-7xl font-bold font-heading text-white mb-8 leading-tight">
              Solutions <span className="text-transparent bg-clip-text bg-gradient-to-r from-gtn-accent to-white">Beyond Boundaries</span>
            </h1>
            <p className="text-xl sm:text-2xl text-gtn-cream max-w-3xl mx-auto font-body font-light leading-relaxed">
              Founded on sisterhood and a shared vision. We deliver practical solutions that go beyond the expected.
            </p>
          </div>
        </section>
      </AnimatedSection>

      {/* Our Story */}
      <AnimatedSection animation="fade-up" delay={100}>
        <section className="py-24 bg-white overflow-hidden relative">
          {/* Decorative subtle background element */}
          <div className="absolute top-20 right-0 w-1/2 h-full bg-gtn-neutral-light/30 rounded-l-[100px] -z-0"></div>

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Text Content */}
              <div className="order-2 lg:order-1">
                <div className="relative mb-10">
                  <h2 className="text-5xl font-bold font-heading text-gtn-teal leading-tight">
                    Our Story
                  </h2>
                </div>

                <div className="space-y-6 font-body text-gray-600 text-lg leading-relaxed">
                  <p className="text-xl text-gtn-teal font-medium border-l-4 border-gtn-accent pl-6 py-1">
                    GTN Trading PLC started with three sisters who saw an opportunity to do business differently. What began as a family conversation has grown into a company serving clients internationally.
                  </p>
                  <p>
                    We realized that many industry barriers are unnecessary. We built a company that works across sectors like Import/Export, Advertising, and Event Organizing to solve real client problems.
                  </p>
                  <p>
                    Our foundation in family shapes how we work. We bring that same spirit of collaboration and trust to every partnership. Today, GTN Trading is proof that clear vision and hard work lead to results.
                  </p>
                </div>

                <div className="mt-10 flex items-center gap-4">
                  <div className="h-0.5 w-16 bg-gtn-accent"></div>
                  <span className="text-sm font-bold tracking-widest uppercase text-gtn-teal font-heading">The Founders</span>
                </div>
              </div>

              {/* Image Side */}
              <div className="order-1 lg:order-2 relative group">
                <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-[6px] border-white transform lg:rotate-2 transition-transform duration-500 group-hover:rotate-0">
                  <div className="relative h-[500px] w-full bg-gray-200">
                    <Image
                      src="/about-us-vision.png"
                      alt="The three founding sisters of GTN Trading"
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
                {/* Decorative Frame */}
                <div className="absolute top-6 -right-6 w-full h-full border-2 border-gtn-accent rounded-3xl -z-0 lg:rotate-2 group-hover:rotate-3 transition-transform duration-500 hidden lg:block"></div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Mission & Vision */}
      <AnimatedSection animation="fade-up" delay={100}>
        <section className="py-20 bg-gtn-cream pattern-grid">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {/* Mission */}
              <div className="group relative bg-white p-10 rounded-3xl shadow-xl border-2 border-transparent hover:border-gtn-accent overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gtn-cream/50 rounded-bl-full -z-0 group-hover:bg-gtn-accent/10 transition-colors duration-300"></div>

                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gtn-teal text-gtn-accent mb-8 shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Image
                      src="/icons/mission.png"
                      alt="Our Mission"
                      width={40}
                      height={40}
                      className="w-10 h-10 object-contain invert mix-blend-screen opacity-90 transition-all duration-300 group-hover:opacity-100"
                    />
                  </div>

                  <h3 className="text-3xl font-bold font-heading text-gtn-teal mb-4">Our Mission</h3>
                  <p className="text-lg text-gray-600 leading-relaxed font-body">
                    To deliver high-quality products and services by integrating creativity, compassion, and efficiency. We empower women leaders, build transparent relationships, and provide solutions that drive growth for our partners and the community.
                  </p>
                </div>
              </div>

              {/* Vision */}
              <div className="group relative bg-white p-10 rounded-3xl shadow-xl border-2 border-transparent hover:border-gtn-accent overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gtn-cream/50 rounded-bl-full -z-0 group-hover:bg-gtn-accent/10 transition-colors duration-300"></div>

                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gtn-teal text-gtn-accent mb-8 shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Image
                      src="/icons/vision.png"
                      alt="Our Vision"
                      width={40}
                      height={40}
                      className="w-10 h-10 object-contain invert mix-blend-screen opacity-90 transition-all duration-300 group-hover:opacity-100"
                    />
                  </div>

                  <h3 className="text-3xl font-bold font-heading text-gtn-teal mb-4">Our Vision</h3>
                  <p className="text-lg text-gray-600 leading-relaxed font-body">
                    To become one of Ethiopia&apos;s most trusted enterprises, recognized for excellence, innovation, and strategic partnerships that span across creative, commercial, and humanitarian sectors.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Leadership Structure */}
      <AnimatedSection animation="fade-up" delay={100}>
        <section className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold font-heading text-gtn-teal mb-4">Our Leadership & Structure</h2>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto font-body">
                Designed for efficiency and excellence. Our women-led team creates an agile and purposeful organization.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Strategic Leadership Card */}
              <div className="group relative bg-white p-8 rounded-2xl shadow-lg border-2 border-transparent hover:border-gtn-accent transition-all duration-300 hover:-translate-y-2">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gtn-cream/50 rounded-bl-full rounded-tr-xl -z-0 transition-colors group-hover:bg-gtn-accent/20"></div>
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-gtn-teal rounded-xl flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-7 h-7 text-gtn-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gtn-teal mb-3 font-heading">Strategic Leadership</h3>
                  <p className="text-gray-600 font-body text-sm leading-relaxed">
                    We provide holistic oversight to ensure every creative strategy drives measurable market presence.
                  </p>
                </div>
              </div>

              {/* Operational Excellence Card */}
              <div className="group relative bg-white p-8 rounded-2xl shadow-lg border-2 border-transparent hover:border-gtn-accent transition-all duration-300 hover:-translate-y-2">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gtn-cream/50 rounded-bl-full rounded-tr-xl -z-0 transition-colors group-hover:bg-gtn-accent/20"></div>
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-gtn-teal rounded-xl flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-7 h-7 text-gtn-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gtn-teal mb-3 font-heading">Operational Excellence</h3>
                  <p className="text-gray-600 font-body text-sm leading-relaxed">
                    Our lean structure enables us to manage complex global procurement and sourcing with total efficiency.
                  </p>
                </div>
              </div>

              {/* Agile Governance Card */}
              <div className="group relative bg-white p-8 rounded-2xl shadow-lg border-2 border-transparent hover:border-gtn-accent transition-all duration-300 hover:-translate-y-2">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gtn-cream/50 rounded-bl-full rounded-tr-xl -z-0 transition-colors group-hover:bg-gtn-accent/20"></div>
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-gtn-teal rounded-xl flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-7 h-7 text-gtn-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gtn-teal mb-3 font-heading">Agile Governance</h3>
                  <p className="text-gray-600 font-body text-sm leading-relaxed">
                    We lead with a focus on speed and responsiveness to ensure seamless logistics and timely delivery.
                  </p>
                </div>
              </div>

              {/* Quality Commitment Card */}
              <div className="group relative bg-white p-8 rounded-2xl shadow-lg border-2 border-transparent hover:border-gtn-accent transition-all duration-300 hover:-translate-y-2">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gtn-cream/50 rounded-bl-full rounded-tr-xl -z-0 transition-colors group-hover:bg-gtn-accent/20"></div>
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-gtn-teal rounded-xl flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-7 h-7 text-gtn-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gtn-teal mb-3 font-heading">Quality Commitment</h3>
                  <p className="text-gray-600 font-body text-sm leading-relaxed">
                    Our leadership maintains direct accountability for meeting and exceeding global quality benchmarks.
                  </p>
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
            <h2 className="text-4xl font-bold text-white mb-6 font-heading">Ready to Partner with Us?</h2>
            <p className="text-xl text-gtn-cream mb-8 font-body">
              Discover how our values translate into exceptional solutions for your business.
            </p>
            <a
              href="/contact"
              className="inline-block border-2 border-gtn-accent text-gtn-accent px-10 py-4 rounded-none rounded-br-2xl text-lg font-bold font-heading hover:bg-gtn-accent hover:text-gtn-teal transition-all duration-200 text-center"
            >
              Get in Touch
            </a>
          </div>
        </section>
      </AnimatedSection>
    </div>
  )
}
