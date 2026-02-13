"use client";

import React from "react";
import { BarChart3, TrendingUp, PieChart, Info, Download, Calendar, FileText, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export default function ReportsPage() {
    const reportCards = [
        { title: "Production Yield", desc: "Input vs output ratios and efficiency trends across all mill nodes.", icon: BarChart3, color: "text-[#008060]", bg: "bg-[#008060]/5" },
        { title: "Revenue Analysis", desc: "Monthly value cycles, tax liabilities, and global customer distribution.", icon: TrendingUp, color: "text-[#008060]", bg: "bg-[#008060]/5" },
        { title: "Inventory Audit", desc: "Granular stock breakdown by variety, batch, and silo aging logs.", icon: PieChart, color: "text-[#002e25]", bg: "bg-[#002e25]/5" },
        { title: "Logistics Audit", desc: "Gate log integrity, truck turnaround metrics, and fuel efficiency.", icon: FileText, color: "text-[#002e25]", bg: "bg-[#002e25]/5" },
    ];

    const archivedReports = [
        { name: "Monthly Production Feb 2026", date: "Feb 1, 2026", user: "Admin", size: "1.2 MB" },
        { name: "Inventory Audit Q4 2025", date: "Jan 15, 2026", user: "System", size: "450 KB" },
        { name: "Truck Gate Logs Jan 2026", date: "Feb 2, 2026", user: "Supervisor", size: "2.1 MB" },
        { name: "Revenue Audit Full Year 2025", date: "Jan 5, 2026", user: "Admin", size: "15.4 MB" },
        { name: "Electricity Usage Terminal Q4", date: "Jan 2, 2026", user: "System", size: "890 KB" },
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-500 pb-12">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                <div>
                    <h1 className="text-2xl font-bold text-[#002e25] tracking-tight">Intelligence & Analytics</h1>
                    <p className="text-sm font-semibold text-[#6d7175] mt-1">Cross-module data aggregation and strategic operational audits.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="bg-white border border-[#babfc3] hover:bg-[#f6f6f7] text-[#202223] px-4 py-2 rounded font-bold text-xs flex items-center gap-2 transition-all shadow-sm">
                        <Calendar size={14} /> Global Range
                    </button>
                    <button className="bg-[#008060] text-white px-5 py-2.5 rounded font-bold text-xs hover:bg-[#004c3f] transition-all flex items-center gap-2 shadow-sm">
                        <Download size={14} /> Full System Export
                    </button>
                </div>
            </div>

            {/* Main Categories */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {reportCards.map((report) => (
                    <button key={report.title} className="group bg-white border border-[#e1e3e5] p-6 rounded-lg text-left shadow-sm hover:shadow-md hover:border-[#008060] transition-all">
                        <div className={cn("w-12 h-12 rounded flex items-center justify-center mb-8 transition-transform group-hover:scale-110", report.bg, report.color)}>
                            <report.icon size={24} />
                        </div>
                        <h3 className="text-sm font-bold text-[#202223] tracking-tight">{report.title}</h3>
                        <p className="text-xs font-semibold text-[#6d7175] mt-3 leading-relaxed">{report.desc}</p>
                        <div className="mt-8 flex items-center justify-between border-t border-[#f6f6f7] pt-4">
                            <span className="text-[10px] font-black text-[#008060] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all">Compile Matrix</span>
                            <ChevronRight className="text-[#babfc3] group-hover:text-[#008060] transition-colors" size={16} />
                        </div>
                    </button>
                ))}
            </div>

            {/* Detailed Analytics Showcase */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white border border-[#e1e3e5] p-10 rounded-lg shadow-sm overflow-hidden relative group">
                    <h2 className="text-lg font-bold text-[#002e25] mb-2 tracking-tight">Enterprise Yield Utilization</h2>
                    <p className="text-sm font-semibold text-[#6d7175] mb-12">Aggregate comparison of variety output across active global nodes.</p>

                    <div className="h-[280px] flex items-end justify-between gap-3">
                        {[40, 70, 45, 90, 60, 85, 30, 95, 55, 75].map((h, i) => (
                            <div key={i} className="flex-1 flex flex-col items-center group/bar relative h-full justify-end">
                                <div className="absolute -top-10 opacity-0 group-hover/bar:opacity-100 transition-all bg-[#002e25] text-white px-2 py-1 rounded text-[9px] font-bold z-10 shadow-xl pointer-events-none">
                                    {h}% Logic Eff.
                                </div>
                                <div className="w-full bg-[#f6f6f7] border border-[#e1e3e5] rounded-t relative h-[220px] flex items-end overflow-hidden group-hover/bar:border-[#008060] transition-colors">
                                    <motion.div
                                        initial={{ height: 0 }}
                                        animate={{ height: `${h}%` }}
                                        className="w-full bg-[#008060] rounded-t relative shadow-[0_-4px_10px_rgba(0,128,96,0.2)]"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                                    </motion.div>
                                </div>
                                <span className="text-[8px] font-black text-[#6d7175] uppercase tracking-widest mt-4">Node {i + 1}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-[#f6f6f7]/50 border border-[#e1e3e5] p-8 rounded-lg shadow-sm flex flex-col">
                    <h2 className="text-lg font-bold text-[#002e25] mb-8 tracking-tight">Encrypted Archives</h2>
                    <div className="space-y-4 flex-1">
                        {archivedReports.map((doc) => (
                            <div key={doc.name} className="p-4 bg-white border border-[#e1e3e5] rounded-lg flex items-center justify-between group hover:border-[#008060] transition-all cursor-default">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded bg-[#f6f6f7] flex items-center justify-center text-[#6d7175] group-hover:bg-[#008060]/5 group-hover:text-[#008060] transition-colors">
                                        <FileText size={18} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-[#202223] tracking-tight">{doc.name}</p>
                                        <p className="text-[9px] font-bold text-[#6d7175] uppercase tracking-widest mt-1.5">{doc.date} • {doc.user} • {doc.size}</p>
                                    </div>
                                </div>
                                <button className="p-2 text-[#babfc3] hover:text-[#008060] transition-colors">
                                    <Download size={18} />
                                </button>
                            </div>
                        ))}
                    </div>
                    <button className="w-full text-center py-6 text-[10px] font-black uppercase tracking-[0.3em] text-[#6d7175] hover:text-[#002e25] transition-colors border-t border-[#e1e3e5] mt-8">
                        Access Global Document Vault
                    </button>
                </div>
            </div>

            {/* Notification Bar */}
            <div className="bg-[#002e25] p-8 rounded-lg text-white flex items-start gap-6 shadow-2xl relative overflow-hidden">
                <Info className="text-[#008060] shrink-0" size={28} />
                <div className="relative z-10">
                    <p className="text-sm font-semibold leading-relaxed text-white/70">
                        <strong className="text-white">Note on Data Sovereignty:</strong> System Intelligence modules utilize a 24-hour differential cache to ensure zero-latency terminal performance. For real-time tax audits or instantaneous high-resolution stock valuation, utilize the <strong className="text-[#008060]">Force Node Sync</strong> action available in settings.
                    </p>
                </div>
                {/* Decorative BG */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#008060]/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
            </div>
        </div>
    );
}
