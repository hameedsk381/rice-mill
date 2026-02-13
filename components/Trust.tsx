"use client";

import { motion } from "framer-motion";

const brands = [
    "Sri Vaishnavi Mills", "Golden Grain Industries", "Heritage Rice Tech",
    "Modern Agro Foods", "South India Rice Exporters", "Basmati Hub",
    "Nagarjuna Processing", "Delta Rice Mills"
];

export default function Trust() {
    return (
        <section className="py-12 bg-white border-b border-[#e1e3e5] overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="relative flex overflow-x-hidden">
                    <motion.div
                        animate={{ x: [0, -1920] }}
                        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                        className="flex whitespace-nowrap gap-24 items-center"
                    >
                        {[...brands, ...brands, ...brands].map((brand, i) => (
                            <div key={i} className="flex items-center gap-3">
                                <div className="w-6 h-6 rounded bg-[#202223] flex items-center justify-center text-white text-[10px] font-bold">
                                    {brand[0]}
                                </div>
                                <span className="text-sm font-bold text-[#6d7175] opacity-60 hover:opacity-100 transition-opacity">
                                    {brand}
                                </span>
                            </div>
                        ))}
                    </motion.div>

                    {/* Gradient Overlays */}
                    <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
                    <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />
                </div>
            </div>
        </section>
    );
}
