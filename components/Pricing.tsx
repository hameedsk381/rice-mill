"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";

const plans = [
    {
        name: "Standard Deployment",
        price: "Contact",
        period: "per mill",
        desc: "Custom on-premise or cloud installation for single mill units.",
        features: ["Full Inventory Control", "Gate-Entry System", "Staff Training", "1-Year Maintenance", "Standard Automation Sync"]
    },
    {
        name: "Enterprise Custom",
        price: "Tailored",
        period: "quotation",
        desc: "High-volume solutions with complex automation and full customization.",
        features: ["Custom Weigh-bridge API", "Multi-Unit Sync", "Dedicated Support Team", "On-site Deployment", "Priority Feature Roadmap"],
        popular: true
    },
    {
        name: "Government/Large Group",
        price: "RFP",
        period: "based",
        desc: "Unified control for state-level or large industry groups.",
        features: ["Aggregated Reporting", "State-Level Compliance", "Custom SSO Integration", "Executive Dashboard", "Full System Maintenance"]
    }
];

export default function Pricing() {
    return (
        <section id="pricing" className="py-24 bg-[#f6f6f7]">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-[#002e25] tracking-tight">Deployment & Support.</h2>
                    <p className="text-[#6d7175] text-lg mt-6">We provide custom-quoted solutions based on your mill's specific capacity and automation requirements.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {plans.map((plan, i) => (
                        <div key={i} className={`bg-white rounded-lg p-10 border transition-all ${plan.popular ? 'border-[#008060] shadow-xl ring-1 ring-[#008060]' : 'border-[#e1e3e5] shadow-sm'}`}>
                            <div className="mb-8">
                                <h3 className="text-xl font-bold text-[#002e25] mb-2">{plan.name}</h3>
                                <p className="text-sm text-[#6d7175] font-semibold leading-relaxed">{plan.desc}</p>
                            </div>

                            <div className="mb-8 flex items-baseline gap-1">
                                <span className="text-4xl font-bold text-[#002e25]">{plan.price}</span>
                                <span className="text-sm font-semibold text-[#6d7175] ml-1">{plan.period}</span>
                            </div>

                            <hr className="border-[#e1e3e5] mb-8" />

                            <ul className="space-y-4 mb-10 min-h-[200px]">
                                {plan.features.map((feature, idx) => (
                                    <li key={idx} className="flex gap-3 text-sm font-semibold text-[#202223]">
                                        <Check size={18} className="text-[#008060] shrink-0" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <Link
                                href="/contact"
                                className={`block w-full text-center py-4 rounded font-bold transition-all ${plan.popular ? 'bg-[#008060] text-white hover:bg-[#004c3f]' : 'bg-white border border-[#babfc3] text-[#202223] hover:bg-gray-50'}`}
                            >
                                Request Quotation
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
