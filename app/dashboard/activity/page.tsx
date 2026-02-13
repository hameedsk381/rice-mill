"use client";

import React, { useState } from "react";
import {
    History,
    Search,
    Filter,
    Download,
    Calendar,
    Info,
    AlertTriangle,
    CheckCircle2,
    XCircle,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const logData = [
    { id: 1, event: "Truck Entry", category: "Logistics", action: "GATE_IN", user: "G. Warden", time: "2026-02-13 12:05:22", status: "Success", severity: "Info" },
    { id: 2, event: "Weighing Terminal", category: "Inventory", action: "PADDY_WEIGHT_VERIFIED", user: "S. Weigh", time: "2026-02-13 11:58:15", status: "Success", severity: "Success" },
    { id: 3, event: "System Login", category: "Security", action: "EXECUTIVE_AUTH", user: "A. Patel", time: "2026-02-13 11:45:00", status: "Success", severity: "Info" },
    { id: 4, event: "Stock Critical", category: "Inventory", action: "LOW_STOCK_ALERT", user: "System", time: "2026-02-13 11:30:10", status: "Critical", severity: "Danger" },
    { id: 5, event: "Delivery Dispatch", category: "Distribution", action: "BAY_LOAD_START", user: "D. Manager", time: "2026-02-13 11:15:12", status: "Success", severity: "Success" },
    { id: 6, event: "Inventory Shift", category: "Silo Ops", action: "INTERNAL_TRANSFER", user: "S. Supervisor", time: "2026-02-13 10:50:00", status: "Warning", severity: "Warning" },
    { id: 7, event: "Gate Exit", category: "Logistics", action: "GATE_OUT_COMPLETE", user: "G. Warden", time: "2026-02-13 10:42:33", status: "Success", severity: "Success" },
    { id: 8, event: "Quality Grading", category: "Production", action: "SAMPLE_LAB_PASS", user: "Q. Analyst", time: "2026-02-13 10:20:11", status: "Success", severity: "Success" },
    { id: 9, event: "Config Change", category: "Settings", action: "API_KEY_ROTATED", user: "A. Admin", time: "2026-02-13 09:30:00", status: "Success", severity: "Info" },
    { id: 10, event: "Batch Closure", category: "Production", action: "MILL_CYCLE_END", user: "M. Operator", time: "2026-02-13 09:15:00", status: "Success", severity: "Success" },
];

export default function ActivityLogsPage() {
    const [searchTerm, setSearchTerm] = useState("");

    return (
        <div className="space-y-8 animate-in fade-in duration-500 pb-12">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                <div>
                    <h1 className="text-2xl font-bold text-[#002e25] tracking-tight">Audit Terminal</h1>
                    <p className="text-sm font-semibold text-[#6d7175] mt-1">Comprehensive trail of mill operations, encrypted telemetry, and internal modifications.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="bg-white border border-[#babfc3] hover:bg-[#f6f6f7] text-[#202223] px-4 py-2 rounded font-bold text-xs flex items-center gap-2 transition-all shadow-sm">
                        <Calendar size={14} /> Global Timeline
                    </button>
                    <button className="bg-[#008060] text-white px-5 py-2.5 rounded font-bold text-xs hover:bg-[#004c3f] transition-all flex items-center gap-2 shadow-sm">
                        <Download size={14} /> Export Audit
                    </button>
                </div>
            </div>

            {/* Main Table Card */}
            <div className="bg-white border border-[#e1e3e5] rounded-lg shadow-sm overflow-hidden">
                <div className="p-4 border-b border-[#e1e3e5] flex flex-col md:flex-row gap-4 items-center justify-between bg-[#f6f6f7]/30">
                    <div className="flex bg-white border border-[#e1e3e5] p-1 rounded gap-1 w-full md:w-auto overflow-x-auto shadow-sm">
                        {["All Activities", "Inventory", "Logistics", "Production", "Security"].map((filter) => (
                            <button key={filter} className={cn(
                                "px-4 py-2 text-xs font-bold rounded transition-all whitespace-nowrap",
                                filter === "All Activities" ? "bg-[#002e25] text-white shadow-sm" : "text-[#6d7175] hover:text-[#202223]"
                            )}>
                                {filter}
                            </button>
                        ))}
                    </div>

                    <div className="flex gap-2 w-full md:w-auto">
                        <div className="relative flex-1 md:w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6d7175]" size={14} />
                            <input
                                placeholder="Search executor or terminal action..."
                                className="pl-9 h-10 w-full text-xs font-semibold border border-[#e1e3e5] rounded bg-white focus:border-[#008060] outline-none transition-all shadow-sm"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <button className="bg-white border border-[#babfc3] hover:bg-[#f6f6f7] text-[#202223] px-3 py-2 rounded shadow-sm">
                            <Filter size={14} />
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto bg-white">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-[#f6f6f7] border-b border-[#e1e3e5]">
                                <th className="px-6 py-4 text-[10px] font-black text-[#6d7175] uppercase tracking-widest">Global Timestamp</th>
                                <th className="px-6 py-4 text-[10px] font-black text-[#6d7175] uppercase tracking-widest">Node Category</th>
                                <th className="px-6 py-4 text-[10px] font-black text-[#6d7175] uppercase tracking-widest">Operation Signature</th>
                                <th className="px-6 py-4 text-[10px] font-black text-[#6d7175] uppercase tracking-widest">Executor ID</th>
                                <th className="px-6 py-4 text-[10px] font-black text-[#6d7175] uppercase tracking-widest text-right">Encrypted Audit</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#e1e3e5]">
                            {logData.map((log) => (
                                <tr key={log.id} className="group hover:bg-[#f6f6f7]/50 transition-colors">
                                    <td className="px-6 py-5">
                                        <div className="text-xs font-bold text-[#202223] font-mono tracking-tighter">{log.time}</div>
                                    </td>
                                    <td className="px-6 py-5 uppercase">
                                        <span className="px-3 py-1 bg-[#f6f6f7] border border-[#e1e3e5] rounded text-[9px] font-black text-[#6d7175] tracking-[0.2em]">
                                            {log.category}
                                        </span>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex flex-col">
                                            <span className="text-sm font-bold text-[#002e25] leading-none tracking-tight">{log.event}</span>
                                            <span className="text-[10px] font-bold text-[#6d7175] mt-2 uppercase tracking-widest font-mono">{log.action}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-[#008060]/10 flex items-center justify-center text-[10px] font-bold text-[#008060] transition-transform group-hover:rotate-6">
                                                {log.user.charAt(0)}
                                            </div>
                                            <span className="text-xs font-bold text-[#202223] tracking-tight">{log.user}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-right">
                                        <div className="inline-flex items-center gap-3">
                                            <span className={cn(
                                                "text-[9px] font-black uppercase tracking-[0.2em]",
                                                log.severity === "Info" ? "text-blue-600" :
                                                    log.severity === "Warning" ? "text-amber-600" :
                                                        log.severity === "Danger" ? "text-red-700" : "text-[#008060]"
                                            )}>
                                                {log.status}
                                            </span>
                                            {log.severity === "Info" ? <Info className="text-blue-400" size={14} /> :
                                                log.severity === "Warning" ? <AlertTriangle className="text-amber-400" size={14} /> :
                                                    log.severity === "Danger" ? <XCircle className="text-red-400" size={14} /> :
                                                        <CheckCircle2 className="text-[#008060]" size={14} />}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="p-4 bg-[#f6f6f7] border-t border-[#e1e3e5] flex items-center justify-between">
                    <div className="text-[10px] font-bold text-[#6d7175] uppercase tracking-[0.2em]">
                        Sequence: 1 — 10 of 24,842 global events
                    </div>
                    <div className="flex gap-2">
                        <button className="w-9 h-9 rounded border border-[#babfc3] bg-white flex items-center justify-center text-[#6d7175] hover:text-[#002e25] transition-all shadow-sm">
                            <ChevronLeft size={16} />
                        </button>
                        <button className="w-9 h-9 rounded border border-[#babfc3] bg-white flex items-center justify-center text-[#6d7175] hover:text-[#002e25] transition-all shadow-sm">
                            <ChevronRight size={16} />
                        </button>
                    </div>
                </div>
            </div>

            <div className="bg-[#002e25] p-8 rounded-lg text-white flex items-start gap-6 shadow-2xl relative overflow-hidden">
                <div className="w-12 h-12 rounded bg-[#008060] flex items-center justify-center shrink-0 shadow-lg relative z-10">
                    <History size={24} />
                </div>
                <div className="relative z-10">
                    <h4 className="text-lg font-bold leading-tight tracking-tight">Audit Retention & Sovereignty</h4>
                    <p className="text-sm font-semibold text-white/50 mt-2 leading-relaxed max-w-2xl">
                        Activity logs are stored with cryptographic non-repudiation for 180 days. For long-term multi-year regulatory compliance, ensure manual archival of monthly exports to a secure vault.
                    </p>
                </div>
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#008060]/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
            </div>
        </div>
    );
}
