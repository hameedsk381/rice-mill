"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function CTASection() {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="bg-[#002e25] rounded-xl py-20 px-10 md:px-20 relative overflow-hidden text-center">
                    {/* Background design */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#008060] rounded-full blur-[100px] opacity-20 -translate-y-1/2 translate-x-1/2" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#008060] rounded-full blur-[100px] opacity-20 translate-y-1/2 -translate-x-1/2" />

                    <div className="relative z-10 max-w-3xl mx-auto space-y-8">
                        <h2 className="text-3xl md:text-6xl font-bold text-white tracking-tight leading-tight">
                            Bring your milling operations into the modern era.
                        </h2>
                        <p className="text-xl text-white/70 max-w-2xl mx-auto">
                            Join over 250+ mills that have streamlined their operations and increased their profit margins with RiceOps.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                            <Link href="/dashboard" className="bg-[#008060] hover:bg-[#004c3f] text-white px-10 py-4 rounded font-bold text-lg transition-all flex items-center justify-center gap-2 group">
                                Access Admin Portal <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <button className="bg-transparent border border-white/30 hover:bg-white/10 text-white px-10 py-4 rounded font-bold text-lg transition-all">
                                Talk to a Solution Expert
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
