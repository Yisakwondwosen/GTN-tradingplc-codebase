import AnimatedSection from '@/components/AnimatedSection'
import ContactForm from '@/components/ContactForm'


export const metadata = {
  title: 'Contact Us - GTN Trading PLC',
  description: 'Get in touch with GTN Trading for Import/Export, Advertising, and Humanitarian Logistics inquiries. Located in Addis Ababa, Ethiopia.',
  keywords: ['Contact GTN Trading', 'Business Inquiry Ethiopia', 'Addis Ababa Office'],
}

export default function ContactPage() {
  return (
    <div className="bg-gtn-teal overflow-hidden min-h-screen">
      {/* Creative Hero Section */}
      <AnimatedSection animation="fade" delay={0}>
        <section className="relative pt-24 pb-20 md:pt-32 md:pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
          {/* Dynamic Background Elements */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gtn-accent/10 rounded-full blur-[100px] animate-float opacity-60"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[80px] animate-float animation-delay-2000 opacity-40"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="max-w-4xl">

              <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold font-heading text-white mb-8 leading-none tracking-tighter mix-blend-overlay">
                Let&apos;s <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gtn-accent to-white animate-shimmer bg-[length:200%_auto]">Talk.</span>
              </h1>
              <p className="text-xl md:text-2xl text-gtn-cream/80 font-light leading-relaxed max-w-2xl">
                Ready to transcend boundaries? Whether it's import strategies, creative campaigns, or humanitarian logistics, we're here to listen.
              </p>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Asymmetrical Content Grid */}
      <section className="relative pb-32 px-4 sm:px-6 lg:px-8 z-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* Left Col - Floating Cards */}
            <div className="lg:col-span-5 space-y-8 relative">
              {/* Decorative Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gtn-accent/50 to-transparent hidden lg:block"></div>

              <AnimatedSection animation="fade-right" delay={100}>
                <div className="relative ml-0 lg:ml-16 bg-white/10 backdrop-blur-md border border-white/10 p-8 rounded-3xl hover:bg-white/15 transition-all duration-500 hover:-translate-y-2 group cursor-default">
                  <div className="absolute -left-4 top-8 w-8 h-8 bg-gtn-teal border border-gtn-accent rounded-full flex items-center justify-center z-10 group-hover:scale-110 transition-transform">
                    <svg className="w-4 h-4 text-gtn-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2 font-heading group-hover:text-gtn-accent transition-colors">Visit HQ</h3>
                  <p className="text-gtn-cream/70 font-light leading-relaxed">
                    Besrate Gebriel, Boren Real Estate,<br />1st Floor, Addis Ababa
                  </p>
                </div>
              </AnimatedSection>

              <AnimatedSection animation="fade-right" delay={200}>
                <div className="relative ml-0 lg:ml-8 bg-white/10 backdrop-blur-md border border-white/10 p-8 rounded-3xl hover:bg-white/15 transition-all duration-500 hover:-translate-y-2 group cursor-default">
                  <div className="absolute -left-4 top-8 w-8 h-8 bg-gtn-teal border border-gtn-accent rounded-full flex items-center justify-center z-10 group-hover:scale-110 transition-transform">
                    <svg className="w-4 h-4 text-gtn-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2 font-heading group-hover:text-gtn-accent transition-colors">Electronic Mail</h3>
                  <div className="space-y-1">
                    <a href="mailto:info@gtntrading.com" className="block text-gtn-cream/70 hover:text-white transition-colors">info@gtntrading.com</a>
                  </div>
                </div>
              </AnimatedSection>

              <AnimatedSection animation="fade-right" delay={300}>
                <div className="relative ml-0 lg:ml-24 bg-white/10 backdrop-blur-md border border-white/10 p-8 rounded-3xl hover:bg-white/15 transition-all duration-500 hover:-translate-y-2 group cursor-default">
                  <div className="absolute -left-4 top-8 w-8 h-8 bg-gtn-teal border border-gtn-accent rounded-full flex items-center justify-center z-10 group-hover:scale-110 transition-transform">
                    <svg className="w-4 h-4 text-gtn-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2 font-heading group-hover:text-gtn-accent transition-colors">Direct Line</h3>
                  <p className="text-gtn-accent/90 text-xl font-bold mb-1">0982658786</p>
                  <p className="text-gtn-cream/50 text-sm uppercase tracking-widest">Mon-Sat, 9am - 5pm EAT</p>
                </div>
              </AnimatedSection>
            </div>

            {/* Right Col - Glass Form */}
            <div className="lg:col-span-7 mt-12 lg:mt-0">
              <AnimatedSection animation="fade-up" delay={200}>
                <div className="relative bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl overflow-hidden">
                  {/* Decorative background for form */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-gtn-teal/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
                  <div className="absolute bottom-0 left-0 w-48 h-48 bg-gtn-accent/10 rounded-full blur-3xl -ml-12 -mb-12 pointer-events-none"></div>

                  <div className="relative z-10">
                    <h2 className="text-3xl md:text-4xl font-bold font-heading text-gtn-teal mb-6">Send us a Message</h2>
                    <ContactForm />
                  </div>
                </div>
              </AnimatedSection>
            </div>

          </div>
        </div>
      </section>

      {/* Interactive Map Reveal Section */}
      <section className="relative pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto relative group">

          <div className="relative h-[350px] w-full rounded-[3rem] overflow-hidden bg-gray-900 shadow-2xl">
            {/* Map Iframe */}
            <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105 z-0">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63053.042068940056!2d38.651971621679685!3d8.989152699999991!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b8795bf357a85%3A0x753fe6b8e2dfe132!2zQm9yZW4gQnVpbGRpbmcgfCBCaXNyYXRlIEdlYnJlYWwgfCDhiabhiKjhipUg4YiF4YqV4Yy7IHwg4Yml4Yi14Yir4YmwIOGMiOGJpeGIreGKpOGIjQ!5e0!3m2!1sen!2set!4v1766557611668!5m2!1sen!2set"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale group-hover:grayscale-0 transition-all duration-700"
              ></iframe>
            </div>

            {/* Overlay Content */}
            <div className="absolute inset-0 bg-gtn-teal/90 backdrop-blur-sm flex items-center justify-center transition-all duration-500 group-hover:opacity-0 group-hover:pointer-events-none z-10 transition-delay-300">
              <div className="text-center p-8">
                <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gtn-accent animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-3xl font-bold text-white mb-2 font-heading">Find Us</h3>
                <p className="text-gtn-accent mb-6">Besrate Gebriel, Boren Real Estate</p>
                <span className="inline-block px-6 py-2 rounded-full text-white text-sm font-bold bg-white/5">
                  Hover to Navigate
                </span>
              </div>
            </div>
          </div>

          {/* Decorative floating elements for symmetry */}
          <div className="absolute -left-12 top-1/2 -translate-y-1/2 w-24 h-24 bg-gtn-accent/10 rounded-full blur-xl hidden lg:block"></div>
          <div className="absolute -right-12 top-1/2 -translate-y-1/2 w-24 h-24 bg-gtn-accent/10 rounded-full blur-xl hidden lg:block"></div>
        </div>
      </section>
    </div>
  )
}
