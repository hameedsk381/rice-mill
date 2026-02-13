"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import {
    Package,
    Truck,
    BarChart3,
    Cloud,
    ShieldCheck,
    Smartphone,
    MapPin,
    Clock
} from "lucide-react";

export default function FeaturesPage() {
    const detailedFeatures = [
        {
            title: "Advanced Inventory Core",
            desc: "Beyond simple tracking. Our inventory engine handles moisture evaporation ratios, variety-wise aging, and automated silos allocations.",
            icon: Package
        },
        {
            title: "Smart Logistics Gateway",
            desc: "Synchronized gate-entry system with digital weigh-bridge integration. Reduce human error and manual slip entries.",
            icon: Truck
        },
        {
            title: "Analytical Intelligence",
            desc: "Deep-dive into your mill's performance with head-rice recovery tracking and power consumption analytics.",
            icon: BarChart3
        },
        {
            title: "Cloud & Offline Sync",
            desc: "Works even in low-connectivity environments. Data syncs automatically once the connection is restored.",
            icon: Cloud
        },
        {
            title: "Multi-Role Security",
            desc: "Granular permissions for owners, supervisors, gate wardens, and accountants. Audit every change.",
            icon: ShieldCheck
        },
        {
            title: "Mobile Ops Terminal",
            desc: "Optimized interfaces for tablets and phones, allowing supervisors to check stock from the mill floor.",
            icon: Smartphone
        }
    ];

    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Header */}
            <section className="pt-32 pb-20 bg-[#f6f6f7]">
                <div className="container mx-auto px-6 text-center max-w-3xl">
                    <h1 className="text-4xl md:text-6xl font-bold text-[#002e25] tracking-tight leading-tight">
                        Built for <br />
                        <span className="text-[#008060]">Enterprise Scale.</span>
                    </h1>
                    <p className="text-lg md:text-xl text-[#6d7175] mt-8 leading-relaxed font-semibold">
                        Every feature in RiceOps is designed to eliminate specific bottlenecks identified in high-volume rice processing units.
                    </p>
                </div>
            </section>

            {/* Feature Grid */}
            <section className="py-24">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {detailedFeatures.map((f, i) => (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                key={f.title}
                                className="p-8 rounded-lg border border-[#e1e3e5] bg-white shadow-sm hover:shadow-md transition-shadow"
                            >
                                <div className="w-10 h-10 rounded bg-[#008060]/10 text-[#008060] flex items-center justify-center mb-6">
                                    <f.icon size={20} />
                                </div>
                                <h3 className="text-xl font-bold text-[#002e25] mb-4">{f.title}</h3>
                                <p className="text-[#6d7175] text-sm leading-relaxed font-semibold">{f.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* High Impact Visual */}
            <section className="py-24 bg-[#002e25] text-white">
                <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
                    <div className="lg:w-1/2 space-y-8">
                        <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight">
                            Real-time visibility into <br />
                            <span className="text-[#008060]">Every Warehouse Silo.</span>
                        </h2>
                        <p className="text-white/60 text-lg font-semibold leading-relaxed">
                            Our dynamic mapping system allows you to visualize your entire plant layout. Know exactly where your raw paddy is stored and what's currently being processed.
                        </p>
                        <div className="space-y-4">
                            {[
                                { text: "Dynamic Warehouse Mapping", icon: MapPin },
                                { text: "Variety-wise Segregation", icon: Package },
                                { text: "Ageing & Quality Logs", icon: Clock }
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center gap-4 font-bold">
                                    <div className="w-8 h-8 rounded bg-[#008060] flex items-center justify-center">
                                        <item.icon size={16} />
                                    </div>
                                    {item.text}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="lg:w-1/2">
                        <div className="rounded-lg overflow-hidden shadow-2xl border border-white/10">
                            <img src="https://images.unsplash.com/photo-1590682680695-43b964a3ae17?q=80&w=2000&auto=format&fit=crop" alt="Warehouse Silos" className="w-full grayscale-[0.3]" />
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
