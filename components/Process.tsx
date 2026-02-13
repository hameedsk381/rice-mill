"use client";

import { motion } from "framer-motion";
import { Download, LayoutDashboard, Settings2, Zap } from "lucide-react";

const steps = [
    {
        title: "Platform Setup",
        desc: "Deploy on-premise or connect your mill to our secure cloud platform.",
        icon: Download
    },
    {
        title: "Asset Mapping",
        desc: "Digitize your storage capacity, variety types, and gate locations.",
        icon: Settings2
    },
    {
        title: "Live Data Feed",
        desc: "Staff begin capturing real-time truck, stock, and grading metrics.",
        icon: Zap
    },
    {
        title: "Global Scaling",
        desc: "Review unified analytics and optimize your entire supply chain yield.",
        icon: LayoutDashboard
    }
];

export default function Process() {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="max-w-3xl mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-[#002e25] tracking-tight">Deployment made simple.</h2>
                    <p className="text-[#6d7175] text-lg mt-6">A streamlined journey from traditional milling to digital mastery.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, i) => (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            key={i}
                            className="bg-[#f6f6f7] p-8 rounded-lg space-y-6"
                        >
                            <div className="w-10 h-10 bg-[#008060] text-white rounded flex items-center justify-center font-bold text-sm">
                                {i + 1}
                            </div>
                            <h3 className="text-xl font-bold text-[#002e25]">{step.title}</h3>
                            <p className="text-sm font-semibold text-[#6d7175] leading-relaxed">{step.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
