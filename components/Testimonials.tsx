"use client";

import { motion } from "framer-motion";
import { Quote, Star, CheckCircle2 } from "lucide-react";

const testimonials = [
    {
        name: "Ramesh Reddy",
        role: "Proprietor, Sri Laxmi Rice Tech",
        content: "RiceOps transformed how we handle truck logistics. No more paper gate passes! The transition to a custom digital solution was seamless and tailored exactly to our mill's workflow.",
        location: "Nellore, AP",
        rating: 5
    },
    {
        name: "Sarah Khan",
        role: "Inventory Manager, Global Harvest",
        content: "The real-time stock tracking is a lifesaver. I know exactly how many bags are in Silo 4 at any moment. The level of detail in the custom reporting suite exceeded our expectations.",
        location: "Karnal, Haryana",
        rating: 5
    }
];

export default function Testimonials() {
    return (
        <section id="testimonials" className="py-24 bg-white border-y border-[#e1e3e5]">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
                    <div className="max-w-2xl">
                        <div className="flex items-center gap-2 text-[#008060] font-bold text-xs uppercase tracking-[0.2em] mb-4">
                            <CheckCircle2 size={14} /> Partner Success Stories
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold text-[#002e25] tracking-tight">
                            Trusted by industry leaders in modern milling.
                        </h2>
                    </div>
                    <button className="text-[#008060] font-bold hover:underline mb-2">
                        View all case studies →
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="relative bg-[#f6f6f7] p-10 md:p-14 rounded-2xl border border-[#e1e3e5] group hover:bg-white hover:shadow-xl transition-all duration-500"
                        >
                            <Quote className="text-[#008060] opacity-20 absolute top-10 right-10" size={64} />

                            <div className="flex text-amber-500 mb-8">
                                {[...Array(t.rating)].map((_, i) => (
                                    <Star key={i} size={18} fill="currentColor" strokeWidth={0} />
                                ))}
                            </div>

                            <p className="text-[#202223] text-xl md:text-2xl leading-relaxed mb-10 font-medium tracking-tight">
                                "{t.content}"
                            </p>

                            <div className="pt-8 border-t border-[#e1e3e5] flex items-center justify-between">
                                <div>
                                    <h4 className="font-bold text-[#002e25] text-lg">{t.name}</h4>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="text-sm font-semibold text-[#6d7175]">{t.role}</span>
                                        <span className="w-1 h-1 rounded-full bg-[#babfc3]" />
                                        <span className="text-sm font-semibold text-[#008060]">{t.location}</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
