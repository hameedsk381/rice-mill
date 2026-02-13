"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Target, History, Heart, Shield, Award } from "lucide-react";

export default function AboutPage() {
    const values = [
        { title: "Transparency", desc: "Bringing visibility to every grain move.", icon: Shield },
        { title: "Innovation", desc: "Modern tech for traditional industries.", icon: Target },
        { title: "Sustainability", desc: "Reducing waste through precision tracking.", icon: Heart },
    ];

    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-32 pb-20 bg-[#f6f6f7]">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-3xl"
                    >
                        <h1 className="text-4xl md:text-6xl font-bold text-[#002e25] tracking-tight leading-tight">
                            Modernizing an <br />
                            <span className="text-[#008060]">Essential Industry.</span>
                        </h1>
                        <p className="text-lg md:text-xl text-[#6d7175] mt-8 leading-relaxed max-w-2xl font-medium">
                            We started RiceOps with a simple mission: to empower rice millers with the same digital precision that modern logistics giants use every day.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Mission & Story */}
            <section className="py-24">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col lg:flex-row gap-16 items-center">
                        <div className="lg:w-1/2">
                            <div className="inline-flex items-center gap-2 bg-[#008060]/10 px-4 py-1.5 rounded text-[#008060] text-xs font-bold uppercase tracking-widest mb-6">
                                <History size={14} /> Our Story
                            </div>
                            <h2 className="text-3xl font-bold text-[#002e25] mb-6 tracking-tight">From Mill Floors to Digital Dashboards</h2>
                            <div className="space-y-6 text-[#6d7175] leading-relaxed font-semibold">
                                <p>
                                    RiceOps was built inside a working mill. We didn't build it in a tech hub; we built it on the mill floor, listening to gate wardens, supervisors, and mill owners.
                                </p>
                                <p>
                                    Growing up around the bustle of South India's rice mills, our founders saw firsthand the chaos of harvest season—mountains of paper gate passes, verbal stock updates, and the stress of untracked inventory.
                                </p>
                                <p>
                                    Today, we're proud to support hundreds of mills across the country, transforming the way an entire industry manages its most precious resource.
                                </p>
                            </div>
                        </div>
                        <div className="lg:w-1/2 grid grid-cols-2 gap-4">
                            <div className="rounded-lg overflow-hidden shadow-xl border border-gray-100">
                                <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1913&auto=format&fit=crop" alt="Paddy Fields" className="w-full h-64 object-cover" />
                            </div>
                            <div className="bg-[#002e25] rounded-lg flex flex-col items-center justify-center text-white p-8 text-center mt-8">
                                <div className="text-4xl font-bold mb-2">250+</div>
                                <div className="text-[10px] font-bold uppercase tracking-widest opacity-60">Mills Connected</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-24 bg-[#002e25] text-white">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-3xl font-bold mb-16 tracking-tight">The Values that Guide Us</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {values.map((v) => (
                            <div key={v.title} className="space-y-4">
                                <div className="w-12 h-12 rounded bg-[#008060] mx-auto flex items-center justify-center mb-6">
                                    <v.icon size={24} />
                                </div>
                                <h3 className="text-xl font-bold">{v.title}</h3>
                                <p className="text-white/60 text-sm font-semibold leading-relaxed">{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-24">
                <div className="container mx-auto px-6 text-center max-w-3xl">
                    <Award className="mx-auto text-[#008060] mb-8" size={48} />
                    <h2 className="text-3xl md:text-5xl font-bold text-[#002e25] mb-6">Built for Global Scale.</h2>
                    <p className="text-[#6d7175] text-lg font-semibold mb-12">
                        Whether you are a traditional family-owned mill or a modern high-export unit, RiceOps scales with you.
                    </p>
                    <button className="bg-[#008060] text-white px-10 py-4 rounded font-bold text-lg hover:bg-[#004c3f] transition-all">
                        Join Our Journey
                    </button>
                </div>
            </section>

            <Footer />
        </main>
    );
}
