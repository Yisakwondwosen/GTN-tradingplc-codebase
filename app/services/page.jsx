import Image from 'next/image'
import Link from 'next/link'
import AnimatedSection from '@/components/AnimatedSection'

export const metadata = {
    title: 'Our Services - GTN Trading PLC',
    description: 'Explore our integrated solutions in Creative Services, Humanitarian Supply, and Corporate Procurement.',
}

export default function ServicesPage() {
    return (
        <div className="bg-white overflow-hidden">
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
                            Comprehensive approaches tailored to meet the diverse needs of modern businesses and humanitarian organizations.
                        </p>
                    </div>
                </section>
            </AnimatedSection>

            {/* Creative & Advertising */}
            <AnimatedSection animation="fade-up" delay={100}>
                <section id="creative" className="py-24 relative">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div className="order-2 lg:order-1 relative">
                                <div className="relative z-10">
                                    <h2 className="text-4xl sm:text-5xl font-bold font-heading text-gtn-teal mb-6 leading-tight">
                                        <span className="relative inline-block">
                                            Creative Advertisement
                                            <svg className="absolute -bottom-2 right-0 w-full h-3 text-gtn-accent opacity-40" viewBox="0 0 100 10" preserveAspectRatio="none">
                                                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
                                            </svg>
                                        </span>
                                        <br />
                                        <span className="text-3xl sm:text-4xl font-light text-gray-400">&</span>
                                        <span className="relative inline-block ml-2">
                                            Event Organizing
                                            <span className="absolute -z-10 bottom-2 left-0 w-full h-4 bg-gtn-accent/20 -rotate-1 rounded-sm"></span>
                                        </span>
                                    </h2>
                                    <p className="text-xl text-gray-600 mb-8 font-body leading-relaxed border-l-4 border-gtn-accent pl-6">
                                        We blend strategic storytelling with seamless execution to bring your brand to life. From digital campaigns to immersive live events, we create experiences that resonate and deliver results.
                                    </p>
                                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {[
                                            "Brand Strategy & Identity",
                                            "Advertisement and Video Production",
                                            "Corporate Events",
                                            "Promotional Materials"
                                        ].map((item, i) => (
                                            <li key={i} className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gtn-cream transition-colors duration-200">
                                                <svg className="h-5 w-5 text-gtn-teal mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                                </svg>
                                                <span className="text-gray-800 font-semibold font-body text-sm">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                            <div className="order-1 lg:order-2 relative group">
                                <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl border-[8px] border-white transform lg:rotate-2 transition-transform duration-500 group-hover:rotate-0 h-[500px]">
                                    <Image
                                        src="/ethiopian-creative-team.png"
                                        alt="Ethiopian creative team brainstorming"
                                        fill
                                        className="object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gtn-teal/20 mix-blend-multiply"></div>
                                </div>
                                {/* Decorative elements */}
                                <div className="absolute top-10 -right-4 w-full h-full border-2 border-gtn-teal rounded-[2.5rem] -z-0 lg:rotate-6 opacity-30"></div>
                                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-gtn-accent/20 rounded-full blur-2xl"></div>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Humanitarian Solutions */}
            <AnimatedSection animation="fade-up" delay={100}>
                <section id="humanitarian" className="py-24 bg-gtn-neutral-light relative">
                    <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-white to-transparent"></div>
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div className="order-2 lg:order-1 relative group">
                                <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl border-[8px] border-white transform lg:-rotate-2 transition-transform duration-500 group-hover:rotate-0 h-[500px]">
                                    <Image
                                        src="/ethiopian-humanitarian-team.png"
                                        alt="Ethiopian humanitarian team distributing aid"
                                        fill
                                        className="object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gtn-teal/20 mix-blend-multiply"></div>
                                </div>
                                <div className="absolute top-10 -left-4 w-full h-full border-2 border-gtn-accent rounded-[2.5rem] -z-0 lg:-rotate-6 opacity-60"></div>
                            </div>

                            <div className="order-1 lg:order-2 relative">
                                <div className="relative z-10">
                                    <h2 className="text-4xl sm:text-5xl font-bold font-heading text-gtn-teal mb-6">Humanitarian<br />Solutions</h2>
                                    <p className="text-xl text-gray-600 mb-8 font-body leading-relaxed border-l-4 border-gtn-teal pl-6">
                                        GTN provides rapid-response logistics and essential supplies for NGOs and relief agencies. We specialize in:
                                    </p>
                                    <ul className="space-y-4">
                                        <li className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-200 p-4 border-l-4 border-gtn-accent">
                                            <h3 className="font-bold text-gtn-teal mb-1">Dignity Kits</h3>
                                            <p className="text-gray-600 text-sm leading-relaxed">Essential aid packages containing specialized hygiene and safety items, assembled in durable packaging to help vulnerable individuals maintain health and security in crisis.</p>
                                        </li>
                                        <li className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-200 p-4 border-l-4 border-gtn-accent">
                                            <h3 className="font-bold text-gtn-teal mb-1">Visibility Materials</h3>
                                            <p className="text-gray-600 text-sm leading-relaxed">High-quality branded apparel (vests, caps), field signage, and vehicle branding to ensure team safety and identification in the field.</p>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent"></div>
                </section>
            </AnimatedSection>

            {/* Import & Supply */}
            <AnimatedSection animation="fade-up" delay={100}>
                <section id="supply" className="py-24 relative">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div className="order-2 lg:order-1 relative">
                                <div className="relative z-10">
                                    <h2 className="text-4xl sm:text-5xl font-bold font-heading text-gtn-teal mb-6">Import &<br />Export</h2>
                                    <p className="text-xl text-gray-600 mb-8 font-body leading-relaxed border-l-4 border-gtn-accent pl-6">
                                        GTN provides expert Import and Export solutions tailored to connect your business to global markets. Reliable, professional, and trade-focused. We facilitate bulk procurement by negotiating large-scale acquisitions and utilize strategic sourcing to identify high-demand international goods. Our core business centers on direct trade and the commercial exchange of commodities, including oilseeds, pulses, and stationery.
                                    </p>
                                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {[
                                            "Bulk Procurement",
                                            "Global Sourcing",
                                            "Supply Chain Mgmt",
                                            "Quality Assurance"
                                        ].map((item, i) => (
                                            <li key={i} className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gtn-cream transition-colors duration-200">
                                                <svg className="h-5 w-5 text-gtn-teal mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                                </svg>
                                                <span className="text-gray-800 font-semibold font-body text-sm">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                            <div className="order-1 lg:order-2 relative group">
                                <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl border-[8px] border-white transform lg:rotate-2 transition-transform duration-500 group-hover:rotate-0 h-[500px]">
                                    <Image
                                        src="/import-supply-port.png"
                                        alt="Busy commercial shipping port at sunset with gantry cranes and container ships"
                                        fill
                                        className="object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gtn-teal/20 mix-blend-multiply"></div>
                                </div>
                                {/* Decorative elements */}
                                <div className="absolute top-10 -right-4 w-full h-full border-2 border-gtn-teal rounded-[2.5rem] -z-0 lg:rotate-6 opacity-30"></div>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* CTA */}
            <AnimatedSection animation="scale" delay={100}>
                <section className="py-24 bg-gtn-teal relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10">
                        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                            <path d="M0,0 L100,0 L100,100 L0,100 Z" fill="url(#grad2)" />
                            <defs>
                                <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" style={{ stopColor: 'rgb(255,255,255)', stopOpacity: 0.2 }} />
                                    <stop offset="100%" style={{ stopColor: 'rgb(0,0,0)', stopOpacity: 0.2 }} />
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>
                    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center relative z-10">
                        <h2 className="text-4xl font-bold text-white mb-8 font-heading">Have a Project in Mind?</h2>
                        <p className="text-xl text-gtn-cream mb-10 font-body max-w-2xl mx-auto">
                            Let&apos;s discuss how our tailored solutions can help your organization achieve its goals efficiently and creatively.
                        </p>
                        <Link
                            href="/quote"
                            className="inline-block border-2 border-gtn-accent text-gtn-accent px-12 py-5 rounded-none rounded-br-2xl text-xl font-bold font-heading hover:bg-gtn-accent hover:text-gtn-teal transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-gtn-accent/30"
                        >
                            Request a Quote
                        </Link>
                    </div>
                </section>
            </AnimatedSection>
        </div>
    )
}
