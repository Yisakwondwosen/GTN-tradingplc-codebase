import Link from 'next/link'
import Image from 'next/image'
import AnimatedSection from '@/components/AnimatedSection'


export const metadata = {
  title: 'GTN Trading PLC - Solutions Beyond Boundaries',
  description: 'Bridging the gap between Creative Strategy, Global Supply, and Humanitarian Impact. Your trusted partner in Ethiopia.',
  keywords: ['Import Export Ethiopia', 'Creative Agency Addis Ababa', 'Humanitarian Logistics', 'Event Organizing Ethiopia', 'GTN Trading'],
}

export default function Home() {
  return (
    <div className="bg-white overflow-hidden">
      {/* Hero Section */}
      <AnimatedSection animation="fade" delay={0}>
        <section className="relative min-h-[90vh] flex items-center justify-center bg-gtn-teal py-10 lg:py-0 overflow-hidden">
          {/* Creative Background Elements */}
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gtn-accent/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4 pointer-events-none"></div>

          {/* Grid Pattern Overlay */}
          <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#DBFB1E 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

          <div className="absolute inset-0 bg-gradient-to-r from-gtn-teal via-gtn-teal/90 to-transparent z-0"></div>

          <Image
            src="/ethiopian-hero-female.png"
            alt="GTN Trading female leadership and logistics"
            fill
            sizes="100vw"
            className="object-cover -z-10 mix-blend-overlay opacity-50"
            priority
          />

          <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full h-full flex flex-col justify-center">
            <div className="max-w-4xl pt-0">

              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold font-heading text-white mb-8 leading-none tracking-tight">
                Solutions <br />
                <span className="relative inline-block">
                  <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-gtn-accent to-white">Beyond</span>
                  <svg className="absolute w-full h-3 -bottom-1 left-0 text-gtn-accent opacity-60" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0 5 Q 50 10 100 5 L 100 10 L 0 10 Z" fill="currentColor" />
                  </svg>
                </span> <br />
                Boundaries.
              </h1>
              <p className="text-xl sm:text-2xl text-gray-200 mb-12 font-body font-light leading-relaxed max-w-2xl border-l-4 border-gtn-accent pl-6">
                Bridging the gap between <strong className="font-bold text-white">Creative Strategy</strong>, <strong className="font-bold text-white">Global Supply</strong>, and <strong className="font-bold text-white">Humanitarian Impact</strong>.
              </p>
              <div className="flex flex-col sm:flex-row gap-6">
                <Link
                  href="/services"
                  className="inline-block border-2 border-white text-white px-10 py-5 rounded-none rounded-tl-2xl text-lg font-bold font-heading hover:bg-white hover:text-gtn-teal transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-white/50"
                >
                  Explore Services
                </Link>
                <Link
                  href="/contact"
                  className="inline-block border-2 border-white text-white px-10 py-5 rounded-none rounded-tl-2xl text-lg font-bold font-heading hover:bg-white hover:text-gtn-teal transition-all duration-300"
                >
                  Partner With Us
                </Link>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Our Sectors Overview - Creative Cards */}
      <AnimatedSection animation="fade-up" delay={100}>
        <section className="py-32 bg-gtn-neutral-light relative">
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-gtn-teal to-transparent opacity-10"></div>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-20">
              <div className="max-w-2xl">
                <h2 className="text-5xl font-bold font-heading text-gtn-teal mb-6">Our Core Pillars</h2>
                <p className="text-xl text-gray-600 font-body leading-relaxed">
                  We don&apos;t just deliver services; we craft ecosystems of efficiency. Combining creativity and logistical power to meet your needs.
                </p>
              </div>
              <div className="hidden md:block mb-2">
                <svg className="w-32 h-8 text-gtn-accent" viewBox="0 0 100 24" fill="none">
                  <path d="M0 12h100M85 3l15 9-15 9" stroke="currentColor" strokeWidth="2" />
                </svg>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {/* Creative Card */}
              <div className="group relative bg-white rounded-[2rem] p-8 shadow-xl transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl z-10">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gtn-cream rounded-bl-[100px] z-0 group-hover:bg-gtn-teal group-hover:scale-[20] transition-all duration-700 ease-in-out rounded-tr-[2rem]"></div>
                <div className="relative z-10">

                  <h3 className="text-3xl font-bold font-heading text-gtn-teal mb-4 group-hover:text-white transition-colors duration-300">Creative & Advertising</h3>
                  <p className="text-gray-600 mb-8 font-body group-hover:text-gtn-cream/90 transition-colors duration-300">
                    Branding, communication campaigns, and corporate events that get your message across.
                  </p>
                  <Link href="/services#creative" className="inline-flex items-center text-gtn-accent font-bold group-hover:text-white transition-colors">
                    Explore <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </Link>
                </div>
              </div>

              {/* Humanitarian Card */}
              <div className="group relative bg-gtn-teal rounded-[2rem] p-8 shadow-xl transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl z-10 md:-mt-8">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-bl-[100px] z-0 group-hover:bg-gtn-accent group-hover:scale-[20] transition-all duration-700 ease-in-out rounded-tr-[2rem]"></div>
                <div className="relative z-10">

                  <h3 className="text-3xl font-bold font-heading text-white mb-4 group-hover:text-gtn-teal transition-colors duration-300">Humanitarian Solutions</h3>
                  <p className="text-gtn-cream mb-8 font-body group-hover:text-gtn-teal/80 transition-colors duration-300">
                    Providing dignity kits, hygiene supplies, and rapid distribution to support communities in need.
                  </p>
                  <Link href="/services#humanitarian" className="inline-flex items-center text-gtn-accent font-bold group-hover:text-gtn-teal transition-colors">
                    Explore <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </Link>
                </div>
              </div>

              {/* Import Card */}
              <div className="group relative bg-white rounded-[2rem] p-8 shadow-xl transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl z-10">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gtn-cream rounded-bl-[100px] z-0 group-hover:bg-gtn-teal group-hover:scale-[20] transition-all duration-700 ease-in-out rounded-tr-[2rem]"></div>
                <div className="relative z-10">

                  <h3 className="text-3xl font-bold font-heading text-gtn-teal mb-4 group-hover:text-white transition-colors duration-300">Import & Supply</h3>
                  <p className="text-gray-600 mb-8 font-body group-hover:text-gtn-cream/90 transition-colors duration-300">
                    Reliable sourcing and procurement for government, NGOs, and the private sector.
                  </p>
                  <Link href="/services#supply" className="inline-flex items-center text-gtn-accent font-bold group-hover:text-white transition-colors">
                    Explore <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* About Us Teaser - Creative Asymmetric Layout */}
      <AnimatedSection animation="fade-up" delay={100}>
        <section className="py-24 bg-white overflow-hidden">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="relative">
              {/* Decorative large text */}
              <span className="absolute -top-24 -left-20 text-[200px] font-bold text-gray-50 opacity-60 z-0 font-heading select-none pointer-events-none">GTN</span>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
                <div className="relative group">
                  <div className="relative h-[600px] w-full bg-gtn-neutral-light rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl rotate-2 group-hover:rotate-0 transition-all duration-700">
                    <Image
                      src="/assets/vision-of-unity.png"
                      alt="Collaborative female-led team working together"
                      fill
                      className="object-cover scale-110 group-hover:scale-100 transition-transform duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gtn-teal/90 via-transparent to-transparent opacity-60"></div>

                    <div className="absolute bottom-10 left-10 text-white">
                      <p className="text-2xl font-heading">Empowering Growth.</p>
                    </div>
                  </div>
                  {/* Offset border */}
                  <div className="absolute top-10 -right-6 w-full h-full rounded-[3rem] border-2 border-gtn-teal -z-10 -rotate-2 group-hover:rotate-2 transition-all duration-700"></div>
                </div>

                <div className="lg:pl-10">
                  <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-gtn-teal mb-6 lg:mb-8 leading-tight">
                    Founded on a <br /><span>Vision of Unity</span>
                  </h3>
                  <p className="text-lg sm:text-xl text-gray-600 mb-6 lg:mb-8 font-body leading-relaxed">
                    GTN Trading PLC was founded by three sisters with a shared goal. We believe that good collaboration and honest work lead to better results for everyone.
                  </p>
                  <div className="bg-gtn-cream/30 p-8 rounded-2xl mb-10 border-l-4 border-gtn-accent">
                    <p className="text-lg text-gtn-teal font-medium font-body italic">
                      &quot;<strong className="text-gtn-teal not-italic">Women Empowerment</strong> is at our core. We support women in leadership and promote inclusive business in Ethiopia.&quot;
                    </p>
                  </div>

                  <Link
                    href="/about"
                    className="inline-flex items-center space-x-2 text-lg font-bold text-gtn-teal hover:text-gtn-accent transition-colors group"
                  >
                    <span>Read Our Full Story</span>
                    <span className="w-8 h-8 rounded-full bg-gtn-teal text-white flex items-center justify-center group-hover:bg-gtn-accent group-hover:text-gtn-teal transition-all">
                      <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Graphic Values Section */}

      <AnimatedSection animation="fade-up" delay={100}>
        <section className="py-24 bg-gtn-teal relative overflow-hidden">
          {/* Subtle Background Gradient for Depth */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-transparent pointer-events-none"></div>

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Header */}
            <div className="text-center mb-16">
              <span className="text-gtn-accent font-bold tracking-[0.2em] text-sm uppercase mb-4 block">What Drives Us</span>
              <h2 className="text-5xl md:text-6xl font-bold font-heading text-white mb-8">Our Core Values</h2>
              <div className="w-24 h-1.5 bg-gtn-accent mx-auto rounded-full shadow-[0_0_15px_rgba(219,251,30,0.6)]"></div>
            </div>

            {/* Values Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {[
                { name: 'Integrity', icon: (props) => <Image src="/icons/integrity.png" alt="Integrity" width={40} height={40} className={`${props.className} !w-9 !h-9 object-contain invert mix-blend-screen opacity-90 transition-all duration-300 group-hover:opacity-100`} /> },
                { name: 'Quality', icon: (props) => <Image src="/icons/quality.png" alt="Quality" width={40} height={40} className={`${props.className} !w-9 !h-9 object-contain invert mix-blend-screen opacity-90 transition-all duration-300 group-hover:opacity-100`} /> },
                { name: 'Customer Focus', icon: (props) => <Image src="/icons/customer.png" alt="Customer Focus" width={40} height={40} className={`${props.className} !w-9 !h-9 object-contain invert mix-blend-screen opacity-90 transition-all duration-300 group-hover:opacity-100`} /> },
                { name: 'Innovation', icon: (props) => <Image src="/icons/innovation.png" alt="Innovation" width={40} height={40} className={`${props.className} !w-9 !h-9 object-contain invert mix-blend-screen opacity-90 transition-all duration-300 group-hover:opacity-100`} /> },
                { name: 'Women Empowerment', icon: (props) => <Image src="/icons/women-empowerment.png" alt="Women Empowerment" width={40} height={40} className={`${props.className} !w-9 !h-9 object-contain invert mix-blend-screen opacity-90 transition-all duration-300 group-hover:opacity-100`} /> }
              ].map((value, idx) => (
                <div key={idx} className="group relative">
                  <div className="aspect-square p-6 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-gtn-accent/50 transition-all duration-300 flex flex-col items-center justify-center text-center">
                    <div className="w-14 h-14 rounded-full border-2 border-gtn-accent flex items-center justify-center mb-6 group-hover:bg-gtn-accent group-hover:text-gtn-teal text-gtn-accent transition-all duration-300">
                      <value.icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-lg font-bold font-heading text-white">{value.name}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Partners Preview Ticker */}
      <section className="py-20 bg-white border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h3 className="text-center text-gray-500 font-heading font-semibold uppercase tracking-widest mb-12">Trusted By Industry Leaders</h3>
          <div className="relative w-full overflow-hidden mask-linear-fade">
            {/* Gradient Masks for fade edges */}
            <div className="absolute top-0 left-0 h-full w-20 bg-gradient-to-r from-white to-transparent z-10"></div>
            <div className="absolute top-0 right-0 h-full w-20 bg-gradient-to-l from-white to-transparent z-10"></div>

            <div className="flex w-max animate-scroll gap-20 items-center transition-all duration-500">
              {/* First Set */}
              {[
                { src: "/partners/african-union.png", alt: "African Union" },
                { src: "/partners/pathfinder.png", alt: "Pathfinder" },
                { src: "/partners/ipdc.png", alt: "IPDC" },
                { src: "/partners/amibara.png", alt: "Amibara" },
                { src: "/partners/active-advertising.png", alt: "Active Advertising" },
                { src: "/partners/undp.png", alt: "UNDP" },
                { src: "/partners/unesco.png", alt: "UNESCO" }
              ].map((p, i) => (
                <div key={i} className="relative w-28 h-28 shrink-0 flex items-center justify-center">
                  <Image src={p.src} alt={p.alt} width={150} height={100} className="object-contain max-h-24 max-w-full" />
                </div>
              ))}

              {/* Duplicate Set for Loop */}
              {[
                { src: "/partners/african-union.png", alt: "African Union" },
                { src: "/partners/pathfinder.png", alt: "Pathfinder" },
                { src: "/partners/ipdc.png", alt: "IPDC" },
                { src: "/partners/amibara.png", alt: "Amibara" },
                { src: "/partners/active-advertising.png", alt: "Active Advertising" },
                { src: "/partners/undp.png", alt: "UNDP" },
                { src: "/partners/unesco.png", alt: "UNESCO" }
              ].map((p, i) => (
                <div key={`dup-${i}`} className="relative w-28 h-28 shrink-0 flex items-center justify-center">
                  <Image src={p.src} alt={p.alt} width={150} height={100} className="object-contain max-h-24 max-w-full" />
                </div>
              ))}
            </div>
          </div>
          <div className="text-center mt-12">
            <Link href="/partners" className="text-gtn-teal font-bold hover:text-gtn-accent transition-colors font-body relative inline-block group">
              View All Partners
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gtn-accent transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <AnimatedSection animation="scale" delay={100}>
        <section className="py-32 bg-gtn-cream relative overflow-hidden">
          {/* Decorative Circles */}
          <div className="absolute -top-10 -right-10 w-64 h-64 border-4 border-gtn-teal/10 rounded-full"></div>
          <div className="absolute -bottom-10 -left-10 w-96 h-96 border-4 border-gtn-accent/20 rounded-full"></div>

          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h2 className="text-5xl font-bold font-heading text-gtn-teal mb-8">Let&apos;s Build Together</h2>
            <p className="text-2xl text-gray-700 mb-12 font-body font-light">
              Ready to explore how we can create <span className="text-gtn-teal font-bold">solutions beyond boundaries</span> for your business?
            </p>
            <Link
              href="/quote"
              className="inline-block border-2 border-gtn-teal text-gtn-teal px-12 py-5 rounded-none rounded-br-2xl text-xl font-bold font-heading hover:bg-gtn-teal hover:text-white transition-all duration-300 shadow-xl hover:-translate-y-2"
            >
              Get a Quote
            </Link>
          </div>
        </section>
      </AnimatedSection>
    </div>
  )
}

