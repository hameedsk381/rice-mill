"use client";

import React from "react";
import { User, Bell, Globe, ShieldCheck, Database, CreditCard, HelpCircle, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
    const sections = [
        {
            group: "Personal",
            items: [
                { title: "Staff Profile", icon: User, desc: "Personal information, signature and contact details", color: "text-[#008060]", bg: "bg-[#008060]/5" },
                { title: "Security & Encryption", icon: ShieldCheck, desc: "Password rotation and multi-factor authentication", color: "text-[#008060]", bg: "bg-[#008060]/5" },
                { title: "Alert Preferences", icon: Bell, desc: "Control SMS and Email notifications for critical stock", color: "text-amber-600", bg: "bg-amber-50" },
            ]
        },
        {
            group: "Enterprise Configuration",
            items: [
                { title: "Legal Entity Details", icon: Globe, desc: "GSTIN, registration numbers and factory address", color: "text-[#002e25]", bg: "bg-[#002e25]/5" },
                { title: "Hardware Integration", icon: Database, desc: "Configure weigh-bridge APIs and IoT sensor nodes", color: "text-[#002e25]", bg: "bg-[#002e25]/5" },
                { title: "Service Agreement", icon: CreditCard, desc: "Maintenance plan and support service logs", color: "text-[#002e25]", bg: "bg-[#002e25]/5" },
            ]
        }
    ];

    return (
        <div className="space-y-10 animate-in fade-in duration-500 max-w-4xl mx-auto">
            {/* Header */}
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-bold text-[#002e25] tracking-tight">System Infrastructure</h1>
                    <p className="text-sm font-semibold text-[#6d7175] mt-1">Configure your personalized mill environment and security protocols.</p>
                </div>
                <button className="bg-white border border-[#babfc3] hover:bg-[#f6f6f7] text-[#202223] px-4 py-2 rounded font-bold text-xs flex items-center gap-2 transition-all">
                    <HelpCircle size={14} /> Knowledge Base
                </button>
            </div>

            {/* Sections */}
            <div className="space-y-12">
                {sections.map((group) => (
                    <div key={group.group} className="space-y-4">
                        <h2 className="text-[10px] font-bold text-[#6d7175] uppercase tracking-[0.2em] px-1">{group.group}</h2>
                        <div className="bg-white border border-[#e1e3e5] rounded-lg shadow-sm divide-y divide-[#f6f6f7] overflow-hidden">
                            {group.items.map((item) => (
                                <button key={item.title} className="w-full p-6 flex items-center justify-between hover:bg-[#f6f6f7]/50 transition-all text-left group">
                                    <div className="flex items-center gap-5">
                                        <div className={cn("w-12 h-12 rounded flex items-center justify-center transition-transform group-hover:scale-105", item.bg, item.color)}>
                                            <item.icon size={22} />
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-bold text-[#202223] tracking-tight">{item.title}</h3>
                                            <p className="text-xs font-semibold text-[#6d7175] mt-1">{item.desc}</p>
                                        </div>
                                    </div>
                                    <ChevronRight size={18} className="text-[#babfc3] group-hover:text-[#008060] transition-colors" />
                                </button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Footer */}
            <div className="pt-10 border-t border-[#e1e3e5] flex flex-col md:flex-row justify-between items-center gap-6 pb-12">
                <div className="text-center md:text-left">
                    <p className="text-[10px] font-bold text-[#6d7175] uppercase tracking-widest leading-loose">
                        RiceOps Unified Kernel v2.4.0 <br />
                        Global Status: <span className="text-[#008060]">OPTIMAL</span>
                    </p>
                </div>
                <div className="flex gap-4">
                    <button className="text-[10px] font-bold text-[#008060] hover:underline uppercase tracking-widest">
                        System Audit
                    </button>
                    <button className="text-[10px] font-bold text-red-600 hover:underline uppercase tracking-widest">
                        Terminate Sessions
                    </button>
                </div>
            </div>
        </div>
    );
}
