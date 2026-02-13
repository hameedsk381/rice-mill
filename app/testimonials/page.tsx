"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Quote, Star, ArrowRight, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function TestimonialsPage() {
    const testimonials = [
        {
            quote: "Since deploying the RiceOps terminal, our truck loading time has decreased by 40%. The gate pass system is indispensable during peak harvest seasons.",
            author: "Ramesh Reddy",
            role: "Proprietor",
            company: "Sri Laxmi Rice Tech",
            location: "Nellore, AP",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop",
            rating: 5
        },
        {
            quote: "Finally, a solution that understands the nuance of milling—Raw Rice, Steam Rice, and precision grading. The custom inventory suite is perfection.",
            author: "Gurpreet Singh",
            role: "Operations Manager",
            company: "Golden Harvest Foods",
            location: "Karnal, Haryana",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1976&auto=format&fit=crop",
            rating: 5
        },
        {
            quote: "I can monitor high-volume production lines from anywhere. The cloud infrastructure provides total operational peace of mind.",
            author: "Anitha Kumar",
            role: "Director of Operations",
            company: "Kaveri Modern Rice Mill",
            location: "Thanjavur, TN",
            image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop",
            rating: 5
        },
        {
            quote: "The weigh-bridge hardware integration eliminated 99% of manual data entry errors. Our audit cycles are now days instead of weeks.",
            author: "Vikram Patel",
            role: "Director",
            company: "Patel Agro Industries",
            location: "Ahmedabad, Gujarat",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop",
            rating: 5
        },
        {
            quote: "The RiceOps team provided White-Glove integration for our complex silo mapping. They are true partners in our digital transformation.",
            author: "Meera Nair",
            role: "QC Head",
            company: "Kerala Rice Mills",
            location: "Palakkad, Kerala",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop",
            rating: 5
        }
    ];

    return (
        <main className="min-h-screen bg-white font-sans">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-40 pb-24 bg-[#002e25] text-white overflow-hidden relative">
                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-3xl"
                    >
                        <div className="flex items-center gap-2 text-[#008060] font-bold text-xs uppercase tracking-[0.2em] mb-6">
                            <CheckCircle2 size={16} /> Partner Success
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-8">
                            Transforming the <br /> <span className="text-[#008060]">Milling Industry</span>, <br /> One Partner at a Time.
                        </h1>
                        <p className="text-white/60 text-xl md:text-2xl leading-relaxed max-w-2xl">
                            Join the growing network of high-volume millers who have modernized their operations with our custom solutions.
                        </p>
                    </motion.div>
                </div>

                {/* Decorative element */}
                <div className="absolute top-0 right-0 w-1/2 h-full bg-[#008060]/5 skew-x-12 translate-x-1/4 pointer-events-none" />
            </section>

            {/* Testimonials Grid */}
            <section className="py-32 bg-[#f6f6f7]">
                <div className="container mx-auto px-6">
                    <div className="columns-1 md:columns-2 lg:columns-3 gap-12 space-y-12">
                        {testimonials.map((t, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="break-inside-avoid bg-white p-10 rounded-2xl border border-[#e1e3e5] hover:shadow-2xl transition-all duration-500 group"
                            >
                                <div className="flex justify-between items-start mb-8">
                                    <div className="flex gap-1 text-amber-500">
                                        {[...Array(5)].map((_, starIndex) => (
                                            <Star
                                                key={starIndex}
                                                size={16}
                                                fill="currentColor"
                                                strokeWidth={0}
                                            />
                                        ))}
                                    </div>
                                    <Quote className="text-[#008060] opacity-10" size={40} />
                                </div>

                                <p className="text-[#202223] text-lg md:text-xl leading-relaxed mb-10 font-medium tracking-tight">
                                    "{t.quote}"
                                </p>

                                <div className="flex items-center gap-4 pt-8 border-t border-[#f6f6f7]">
                                    <img
                                        src={t.image}
                                        alt={t.author}
                                        className="w-14 h-14 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                                    />
                                    <div>
                                        <h4 className="font-bold text-[#002e25] text-base leading-none">{t.author}</h4>
                                        <div className="text-xs font-bold text-[#6d7175] mt-2 uppercase tracking-widest">{t.company}</div>
                                        <div className="text-[10px] font-bold text-[#008060] mt-1 uppercase tracking-widest">{t.location}</div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-32 bg-white">
                <div className="container mx-auto px-6">
                    <div className="bg-[#002e25] rounded-3xl p-12 md:p-24 text-center text-white relative overflow-hidden">
                        <div className="relative z-10 max-w-3xl mx-auto">
                            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-8">
                                Ready to scale your mill with precision?
                            </h2>
                            <p className="text-white/60 text-lg md:text-xl mb-12">
                                Every mill is unique. Let's discuss a custom solution built specifically for your operational requirements.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <button className="w-full sm:w-auto bg-[#008060] hover:bg-[#004c3f] text-white px-10 py-5 rounded font-bold text-lg transition-all shadow-xl">
                                    Contact Sales Detail
                                </button>
                                <button className="w-full sm:w-auto bg-white hover:bg-[#f6f6f7] text-[#002e25] px-10 py-5 rounded font-bold text-lg transition-all">
                                    Download Case Studies
                                </button>
                            </div>
                        </div>

                        {/* Background decoration */}
                        <div className="absolute inset-0 opacity-10 pointer-events-none">
                            <div className="absolute top-0 left-0 w-64 h-64 bg-white/20 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
                            <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#008060] rounded-full blur-3xl translate-y-1/2 translate-x-1/2" />
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
