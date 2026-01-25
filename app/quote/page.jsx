import AnimatedSection from '@/components/AnimatedSection'
import QuoteForm from '@/components/QuoteForm'


export const metadata = {
    title: 'Request a Quote - GTN Trading PLC',
    description: 'Get a tailored quote for your project. We offer competitive pricing for Import/Export, Advertising, and Logistics services.',
    keywords: ['Get Quote Ethiopia', 'Project Estimation', 'Logistics Pricing'],
}

export default function QuotePage() {
    return (
        <div className="bg-gtn-teal min-h-screen pt-32 pb-20 overflow-hidden relative">
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gtn-accent/5 rounded-full blur-3xl translate-y-1/4 -translate-x-1/4 pointer-events-none"></div>
            <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

            <AnimatedSection animation="fade-up" delay={100}>
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 relative z-10">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <h1 className="text-5xl lg:text-7xl font-bold font-heading mb-6 leading-tight text-white">
                            Request a <span className="text-gtn-accent">Quote</span>
                        </h1>
                        <p className="text-xl text-gray-200 font-body font-light max-w-2xl mx-auto">
                            Tell us about your project needs, and we&apos;ll provide a tailored solution that fits your goals and budget.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                        {/* Sidebar / Info Panel - Mobile: Top, Desktop: Left */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-2xl text-white shadow-lg">
                                <h3 className="text-xl font-bold font-heading mb-4 text-gtn-accent">Why Choose GTN?</h3>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-3">
                                        <div className="w-8 h-8 rounded-full bg-gtn-accent/20 flex items-center justify-center text-gtn-accent shrink-0 mt-0.5">
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-lg mb-2 text-white">Rapid Response</h4>
                                            <p className="text-sm text-gray-300 font-light">We prioritize speed without compromising quality, ensuring your project moves forward.</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="w-8 h-8 rounded-full bg-gtn-accent/20 flex items-center justify-center text-gtn-accent shrink-0 mt-0.5">
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-lg mb-2 text-white">Tailored Strategy</h4>
                                            <p className="text-sm text-gray-300 font-light">Every quote is customized. We analyze your specific needs to offer the best value.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="hidden lg:block bg-gtn-accent p-6 rounded-2xl shadow-lg transform rotate-2 hover:rotate-0 transition-transform duration-300">
                                <p className="text-gtn-teal font-bold text-2xl font-heading mb-2">&quot;Excellence is not an act, but a habit.&quot;</p>
                                <p className="text-gtn-teal/80 font-medium">- GTN Philosophy</p>
                            </div>
                        </div>

                        {/* Main Form Area */}
                        <div className="lg:col-span-3 bg-white rounded-3xl shadow-2xl overflow-hidden relative">
                            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-gtn-teal to-gtn-accent"></div>
                            <div className="p-8 sm:p-10">
                                <h3 className="text-2xl font-bold text-gtn-teal mb-8 font-heading relative z-10 flex items-center">
                                    Project Details
                                    <span className="ml-3 h-px flex-1 bg-gray-100"></span>
                                </h3>
                                <QuoteForm />
                            </div>
                        </div>
                    </div>
                </div>
            </AnimatedSection>
        </div>
    )
}
