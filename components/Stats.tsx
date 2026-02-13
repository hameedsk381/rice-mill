"use client";

import { motion } from "framer-motion";

const stats = [
    { label: "Rice Processed", value: "50M+", suffix: "Tons" },
    { label: "Active Enterprise Mills", value: "250", suffix: "+" },
    { label: "Truck Movements", value: "1.2M", suffix: "" },
    { label: "Success Rate", value: "99.9", suffix: "%" },
];

export default function Stats() {
    return (
        <section className="py-24 bg-[#002e25] text-white">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
                    {stats.map((stat, i) => (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                            key={i}
                        >
                            <div className="flex items-baseline justify-center gap-1 mb-2">
                                <span className="text-4xl md:text-6xl font-bold tracking-tight">{stat.value}</span>
                                <span className="text-xl opacity-60 font-semibold">{stat.suffix}</span>
                            </div>
                            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#008060]">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
