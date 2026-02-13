"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
    {
        q: "Do I need special hardware at the weigh-bridge?",
        a: "No, RiceOps can work with any existing digital weigh-bridge. We offer simple APIs or a manual entry terminal that verifies with printed slips."
    },
    {
        q: "Is our mill data secure and private?",
        a: "Absolutely. We use banking-grade encryption for all data. Your inventory and financial logs are private to your organization and never shared."
    },
    {
        q: "How long does it take for staff to learn the system?",
        a: "The interface is designed for speed and clarity. Most gate wardens and inventory managers learn the basics in under 30 minutes."
    },
    {
        q: "Can I manage multiple mill locations?",
        a: "Yes, our Multi-Unit plan allows you to toggle between different mill locations from a single admin dashboard with unified reporting."
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-24 bg-white border-t border-[#e1e3e5]">
            <div className="container mx-auto px-6 max-w-4xl">
                <div className="mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold text-[#002e25] tracking-tight mb-4">Questions & Answers</h2>
                    <p className="text-[#6d7175] text-lg">Everything you need to know about the platform.</p>
                </div>

                <div className="divide-y divide-[#e1e3e5]">
                    {faqs.map((faq, i) => (
                        <div key={i} className="py-4">
                            <button
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                className="w-full text-left py-4 flex items-center justify-between group"
                            >
                                <span className="text-lg font-bold text-[#202223] group-hover:text-[#008060] transition-colors">{faq.q}</span>
                                <div className={`transition-all ${openIndex === i ? 'text-[#008060]' : 'text-[#6d7175]'}`}>
                                    {openIndex === i ? <Minus size={20} /> : <Plus size={20} />}
                                </div>
                            </button>

                            <AnimatePresence>
                                {openIndex === i && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="pb-6 text-sm font-semibold text-[#6d7175] leading-relaxed max-w-2xl">
                                            {faq.a}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
