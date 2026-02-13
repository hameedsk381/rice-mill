"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

const Hero = () => {
    return (
        <section className="relative pt-32 pb-20 overflow-hidden warm-gradient-bg">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
                    {/* Left content */}
                    <div className="lg:w-1/2 space-y-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-[#002e25] leading-tight">
                                Manage your entire rice mill <br className="hidden md:block" /> with confidence.
                            </h1>
                            <p className="text-lg md:text-xl text-[#6d7175] mt-6 leading-relaxed max-w-xl">
                                RiceOps is the world's most trusted platform for high-volume mill operations. From inventory to logistics, we've got you covered.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 mt-10">
                                <Link href="/login" className="bg-[#008060] hover:bg-[#004c3f] text-white px-8 py-4 rounded font-bold text-lg text-center transition-all shadow-sm">
                                    Access Admin Portal
                                </Link>
                                <Link href="/contact" className="bg-white border border-[#babfc3] hover:bg-gray-50 text-[#202223] px-8 py-4 rounded font-bold text-lg text-center transition-all">
                                    Book a Demo
                                </Link>
                            </div>

                            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mt-12">
                                <div className="flex items-center gap-2 text-sm font-semibold text-[#004c3f]">
                                    <CheckCircle2 size={18} /> No installation required
                                </div>
                                <div className="flex items-center gap-2 text-sm font-semibold text-[#004c3f]">
                                    <CheckCircle2 size={18} /> Cloud-first architecture
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right visual */}
                    <div className="lg:w-1/2 relative">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="relative z-10"
                        >
                            <div className="bg-white rounded-lg shadow-2xl border border-gray-200 overflow-hidden">
                                {/* Mimicking a professional dashboard UI */}
                                <div className="bg-[#f6f6f7] border-b border-gray-200 p-3 flex gap-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                                </div>
                                <div className="p-1">
                                    <img
                                        src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop"
                                        alt="Analytical Dashboard"
                                        className="w-full aspect-video object-cover rounded-sm grayscale-[0.2] contrast-[1.1]"
                                    />
                                </div>
                            </div>

                            {/* Floating decorative elements (cards) */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -top-6 -right-6 bg-white p-4 rounded-lg shadow-xl border border-gray-100 hidden md:block"
                            >
                                <div className="text-[10px] font-bold text-[#6d7175] uppercase tracking-wider mb-1">Today's Yield</div>
                                <div className="text-xl font-bold text-[#008060] flex items-center gap-1">
                                    +14.2% <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                </div>
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                className="absolute -bottom-6 -left-6 bg-[#002e25] p-5 rounded-lg shadow-xl text-white hidden md:block"
                            >
                                <div className="flex gap-4 items-center">
                                    <div className="w-10 h-10 rounded bg-[#008060] flex items-center justify-center">
                                        <ArrowRight size={20} />
                                    </div>
                                    <div>
                                        <div className="text-[10px] font-bold opacity-60 uppercase">Incoming Trucks</div>
                                        <div className="text-lg font-bold">18 Deliveries</div>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>

                        {/* Background blob */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-white rounded-full blur-3xl -z-10" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
