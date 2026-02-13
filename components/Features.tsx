"use client";

import { motion } from "framer-motion";
import { Package, Truck, BarChart3, ArrowRight } from "lucide-react";

const features = [
    {
        title: "Intelligent Inventory Management",
        desc: "Track every grain from intake to dispatch. Our system automatically categorizes stock by moisture level, variety, and aging, ensuring you always know your mill's net worth.",
        icon: Package,
        image: "https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=2070&auto=format&fit=crop"
    },
    {
        title: "Synchronized Logistics Control",
        desc: "Eliminate gate-entry bottlenecks. Connect your weigh-bridge directly to RiceOps, automate gate passes, and monitor truck turnaround times in real-time.",
        icon: Truck,
        image: "https://images.unsplash.com/photo-1519003553480-cc04ad1b0257?q=80&w=2070&auto=format&fit=crop"
    },
    {
        title: "Enterprise-Grade Analytics",
        desc: "Transform production data into strategic advantage. Monitor yield ratios, head-rice recovery rates, and power consumption through intuitive, real-time dashboards.",
        icon: BarChart3,
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
    }
];

export default function Features() {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-20">
                    <h2 className="text-3xl md:text-5xl font-bold text-[#002e25] tracking-tight">Everything you need to scale your mill.</h2>
                    <p className="text-[#6d7175] text-lg mt-6">Powering the infrastructure of the global rice supply chain.</p>
                </div>

                <div className="space-y-32">
                    {features.map((f, i) => (
                        <div key={i} className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-16 lg:gap-32`}>
                            {/* Feature Text */}
                            <div className="flex-1 space-y-6">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <div className="w-12 h-12 rounded bg-[#008060]/10 text-[#008060] flex items-center justify-center mb-6">
                                        <f.icon size={24} />
                                    </div>
                                    <h3 className="text-3xl font-bold text-[#002e25] leading-tight mb-6">{f.title}</h3>
                                    <p className="text-lg text-[#6d7175] leading-relaxed mb-8">{f.desc}</p>

                                    <button className="flex items-center gap-2 text-[#008060] font-bold hover:gap-3 transition-all">
                                        Explore this feature <ArrowRight size={18} />
                                    </button>
                                </motion.div>
                            </div>

                            {/* Feature Visual */}
                            <div className="flex-1 relative">
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.98 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8 }}
                                    className="rounded-lg overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-gray-100"
                                >
                                    <img src={f.image} alt={f.title} className="w-full h-[400px] object-cover" />
                                </motion.div>

                                {/* Subtle decorative element */}
                                <div className="absolute -z-10 -bottom-8 -right-8 w-64 h-64 bg-[#f6f6f7] rounded-full blur-2xl" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
