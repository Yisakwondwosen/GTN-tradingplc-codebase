import Image from 'next/image'
import Link from 'next/link'
import AnimatedSection from '@/components/AnimatedSection'

export const metadata = {
    title: 'Our Partners - GTN Trading PLC',
    description: 'Our valued partners and clients including African Union, UNDP, and IPDC.',
}

export default function PartnersPage() {
    const partners = [
        { name: 'African Union', logo: '/partners/african-union.png', category: 'International Support' },
        { name: 'UNDP', logo: '/partners/undp.png', category: 'Development' },
        { name: 'Pathfinder International', logo: '/partners/pathfinder.png', category: 'Health & Rights' },
        { name: 'IPDC', logo: '/partners/ipdc.png', category: 'Industrial Development' },
        { name: 'Amibara Properties', logo: '/partners/amibara.png', category: 'Real Estate' },
        { name: 'Young Women of Africa', logo: '/partners/ywoa.png', category: 'Empowerment' },
        { name: 'Active Advertising', logo: '/partners/active-advertising.png', category: 'Creative & Event' },
        { name: 'HEKS EPER', logo: '/partners/heks.png', category: 'Humanitarian Aid' },
        { name: 'UNESCO', logo: '/partners/unesco.png', category: 'Education & Culture' },
    ]

    return (
        <div className="bg-white overflow-hidden">
            {/* Creative Hero Section */}
            <AnimatedSection animation="fade" delay={0}>
                <section className="relative min-h-[60vh] flex items-center bg-gtn-teal overflow-hidden pt-20">
                    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#DBFB1E 2px, transparent 2px)', backgroundSize: '50px 50px' }}></div>
                    {/* Abstract Floating Shapes */}
                    <div className="absolute top-20 right-0 w-96 h-96 bg-gtn-accent/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4"></div>

                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                        <div className="max-w-3xl">
                            <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-gtn-accent/30 bg-gtn-accent/10 backdrop-blur-sm">
                                <span className="text-gtn-accent font-bold tracking-widest text-sm font-heading">TRUSTED NETWORK</span>
                            </div>
                            <h1 className="text-6xl md:text-8xl font-bold font-heading text-white mb-8 leading-none">
                                Power in <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gtn-accent to-white">Partnership.</span>
                            </h1>
                            <p className="text-xl md:text-2xl text-gtn-cream/90 font-light leading-relaxed max-w-2xl border-l-2 border-gtn-accent pl-6">
                                We unite with visionaries and changemakers to build a future beyond boundaries.
                            </p>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Interactive Mosaic Grid */}
            <section className="py-32 relative bg-gray-50">
                {/* Connection Lines Background */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
                    <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <path d="M0 0 L100 100 M100 0 L0 100 M50 0 L50 100 M0 50 L100 50" stroke="currentColor" strokeWidth="0.1" />
                    </svg>
                </div>

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {partners.map((partner, index) => (
                            <AnimatedSection key={index} animation="fade-up" delay={index * 100}>
                                <div className="group relative h-80 w-full perspective-container">
                                    <div className="relative h-full w-full duration-500 flip-card-inner">
                                        {/* Front Side */}
                                        <div className="absolute inset-0 bg-white rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center justify-center p-8 transition-all duration-300 group-hover:shadow-2xl backface-hidden">
                                            <div className="relative w-40 h-40 transition-all duration-500">
                                                <Image
                                                    src={partner.logo}
                                                    alt={partner.name}
                                                    fill
                                                    className="object-contain"
                                                />
                                            </div>
                                            <div className="mt-6 w-12 h-1 bg-gray-100 group-hover:bg-gtn-accent transition-colors duration-300"></div>
                                        </div>

                                        {/* Back Side (Reveal) */}
                                        <div className="absolute inset-0 bg-gtn-teal rounded-3xl shadow-2xl flex flex-col items-center justify-center p-8 text-center flip-card-back backface-hidden overflow-hidden">
                                            {/* Decorative circle */}
                                            <div className="absolute -top-10 -right-10 w-32 h-32 bg-gtn-accent/20 rounded-full blur-xl"></div>

                                            <h3 className="text-2xl font-bold font-heading text-white mb-2 relative z-10">{partner.name}</h3>
                                            <p className="text-gtn-accent font-medium tracking-wide text-sm relative z-10">{partner.category}</p>

                                            <div className="mt-8 relative z-10">
                                                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 text-white border border-white/20">
                                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                                    </svg>
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* Impact Statistic / Quote Section */}
            <section className="py-24 bg-gtn-teal relative overflow-hidden">
                <div className="absolute inset-0">
                    <Image src="/gtn-hero.png" alt="Background" fill className="object-cover opacity-10 mix-blend-overlay" />
                </div>
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <svg className="w-20 h-20 text-gtn-accent mx-auto mb-8 opacity-80" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M14.017 21L14.017 18C14.017 16.8954 13.1216 16 12.017 16H9.01703C7.91246 16 7.01703 16.8954 7.01703 18V21H14.017ZM21.017 21L21.017 18C21.017 16.8954 20.1216 16 19.017 16H16.017C14.9125 16 14.017 16.8954 14.017 18V21H21.017ZM7.01703 21L7.01703 18C7.01703 16.8954 6.1216 16 5.01703 16H2.01703C0.912462 16 0.0170288 16.8954 0.0170288 18V21H7.01703ZM21.017 14V9.24264C21.017 8.44699 20.701 7.68393 20.1383 7.12132L14.1383 1.12132C13.5757 0.558711 12.8126 0.242645 12.017 0.242645H9.01703C8.22138 0.242645 7.45832 0.558711 6.89571 1.12132L0.895715 7.12132C0.333106 7.68393 0.0170288 8.44699 0.0170288 9.24264V14H21.017Z" />
                    </svg>
                    <h2 className="text-3xl md:text-5xl font-bold font-heading text-white mb-10 leading-tight">
                        "GTN Trading has consistently delivered excellence. Their commitment to quality and timeline is unmatched in the industry."
                    </h2>
                    <div className="inline-block border-2 border-gtn-accent px-8 py-3 rounded-full">
                        <p className="font-bold text-gtn-accent font-heading tracking-widest uppercase text-sm">Operations Director, Major NGO Partner</p>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-32 bg-white text-center">
                <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold font-heading text-gtn-teal mb-6">Join Our Global Network</h2>
                    <p className="text-xl text-gray-500 mb-10">Let's collaborate to create sustainable solutions for tomorrow.</p>
                    <Link href="/contact" className="inline-block border-2 border-gtn-teal text-gtn-teal px-12 py-5 rounded-none rounded-br-2xl text-lg font-bold font-heading hover:bg-gtn-teal hover:text-white transition-all duration-300 shadow-xl hover:-translate-y-2">
                        Become a Partner
                    </Link>
                </div>
            </section>


        </div>
    )
}
