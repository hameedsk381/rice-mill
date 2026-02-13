"use client";

import React, { useState } from "react";
import {
    Search,
    Filter,
    Plus,
    Truck,
    MoreVertical,
    MapPin,
    Clock,
    History,
    ArrowDownCircle,
    ArrowUpCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

const truckData = [
    { id: "TRK-001", plate: "KA-05-MQ-4522", driver: "Ramesh Kumar", type: "Inbound", material: "Paddy (Sona)", weight: "24.5T", status: "Unloading", time: "10:30 AM", gate: "Gate 1", duration: "45m" },
    { id: "TRK-002", plate: "TN-22-AX-9988", driver: "Suresh Babu", type: "Outbound", material: "Rice (Premium)", weight: "18.0T", status: "Gate Out", time: "09:15 AM", gate: "Gate 2", duration: "1h 20m" },
    { id: "TRK-003", plate: "AP-16-TC-1234", driver: "Venkatesh", type: "Inbound", material: "Paddy (Raw)", weight: "22.5T", status: "Waiting", time: "08:45 AM", gate: "Gate 1", duration: "2h 10m" },
    { id: "TRK-004", plate: "TS-08-UB-5678", driver: "Rajesh Singh", type: "Outbound", material: "Rice (Steam)", weight: "12.0T", status: "Loading", time: "11:00 AM", gate: "Gate 3", duration: "15m" },
    { id: "TRK-005", plate: "KA-51-MC-3344", driver: "Amit Patel", type: "Inbound", material: "Husk", weight: "8.5T", status: "Completed", time: "07:30 AM", gate: "Gate 2", duration: "40m" },
    { id: "TRK-006", plate: "MH-12-PQ-7711", driver: "Vikram Shah", type: "Inbound", material: "Paddy (Basmati)", weight: "15.2T", status: "Weighing", time: "11:45 AM", gate: "Gate 4", duration: "5m" },
    { id: "TRK-007", plate: "DL-01-SY-2233", driver: "Joginder Pal", type: "Outbound", material: "Broken Rice", weight: "20.0T", status: "Waiting", time: "11:55 AM", gate: "Gate 3", duration: "2m" },
    { id: "TRK-008", plate: "KL-07-ZZ-5566", driver: "Biju Menon", type: "Inbound", material: "Parboiled Paddy", weight: "21.8T", status: "Completed", time: "06:15 AM", gate: "Gate 1", duration: "55m" },
];

export default function TruckManagementPage() {
    const [activeTab, setActiveTab] = useState("All");
    const tabs = ["All", "Incoming", "Outgoing", "Inside Mill"];

    return (
        <div className="space-y-8 animate-in fade-in duration-500 pb-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h1 className="text-2xl font-bold text-[#002e25] tracking-tight">Logistics Terminal</h1>
                    <p className="text-sm font-semibold text-[#6d7175] mt-1">Real-time telemetry of gate entry, weigh-bridge status, and bay assignments.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="bg-white border border-[#babfc3] hover:bg-[#f6f6f7] text-[#202223] px-4 py-2 rounded font-bold text-xs flex items-center gap-2 transition-all">
                        <History size={14} /> Global History
                    </button>
                    <button className="bg-[#008060] text-white px-5 py-2.5 rounded font-bold text-xs hover:bg-[#004c3f] transition-all flex items-center gap-2 shadow-sm">
                        <Plus size={16} /> New Entry Manifest
                    </button>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: "Active Inside Mill", val: "12", icon: Truck, color: "text-[#008060]", bg: "bg-[#008060]/5" },
                    { label: "Incoming Today", val: "28", icon: ArrowDownCircle, color: "text-[#002e25]", bg: "bg-[#002e25]/5" },
                    { label: "Outgoing Today", val: "14", icon: ArrowUpCircle, color: "text-amber-600", bg: "bg-amber-50" },
                ].map((stat, i) => (
                    <div key={i} className="bg-white border border-[#e1e3e5] p-6 rounded-lg shadow-sm flex items-center gap-4 hover:border-[#008060] transition-all group">
                        <div className={cn("w-12 h-12 rounded flex items-center justify-center transition-transform group-hover:scale-110", stat.bg, stat.color)}>
                            <stat.icon size={24} />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-[#002e25] tracking-tight">{stat.val}</div>
                            <p className="text-[10px] font-bold text-[#6d7175] uppercase tracking-[0.2em]">{stat.label}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Table Section */}
            <div className="bg-white border border-[#e1e3e5] rounded-lg shadow-sm overflow-hidden">
                <div className="p-4 border-b border-[#e1e3e5] flex flex-col md:flex-row gap-4 items-center justify-between bg-[#f6f6f7]/30">
                    <div className="flex bg-white border border-[#e1e3e5] p-1 rounded gap-1 w-full md:w-auto overflow-x-auto shadow-sm">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={cn(
                                    "px-4 py-2 text-xs font-bold rounded transition-all whitespace-nowrap",
                                    activeTab === tab ? "bg-[#002e25] text-white shadow-sm" : "text-[#6d7175] hover:text-[#202223]"
                                )}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    <div className="flex gap-2 w-full md:w-auto">
                        <div className="relative flex-1 md:w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6d7175]" size={14} />
                            <input
                                placeholder="Search plate or driver..."
                                className="pl-9 h-10 w-full text-xs font-semibold border border-[#e1e3e5] rounded bg-white focus:border-[#008060] outline-none transition-all shadow-sm"
                            />
                        </div>
                        <button className="bg-white border border-[#babfc3] hover:bg-[#f6f6f7] text-[#202223] px-3 py-2 rounded font-bold text-xs flex items-center gap-2 shadow-sm">
                            <Filter size={14} /> Filter
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto bg-white">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-[#f6f6f7] border-b border-[#e1e3e5]">
                                <th className="px-6 py-4 text-[10px] font-black text-[#6d7175] uppercase tracking-widest">Vehicle Matrix</th>
                                <th className="px-6 py-4 text-[10px] font-black text-[#6d7175] uppercase tracking-widest">Load Signature</th>
                                <th className="px-6 py-4 text-[10px] font-black text-[#6d7175] uppercase tracking-widest text-center">Weight Terminal</th>
                                <th className="px-6 py-4 text-[10px] font-black text-[#6d7175] uppercase tracking-widest">Bay Assignment</th>
                                <th className="px-6 py-4 text-[10px] font-black text-[#6d7175] uppercase tracking-widest">Global Status</th>
                                <th className="px-6 py-4"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#e1e3e5]">
                            {truckData.map((truck) => (
                                <tr key={truck.id} className="group hover:bg-[#f6f6f7]/50 transition-colors">
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg bg-[#f6f6f7] border border-[#e1e3e5] flex items-center justify-center text-[#6d7175] transition-transform group-hover:rotate-6">
                                                <Truck size={18} />
                                            </div>
                                            <div>
                                                <div className="text-sm font-bold text-[#202223] tracking-tight">{truck.plate}</div>
                                                <div className="text-[10px] font-bold text-[#6d7175] uppercase tracking-[0.2em] mt-0.5">{truck.driver}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className={cn("text-[10px] font-black uppercase tracking-widest mb-1", truck.type === "Inbound" ? "text-[#008060]" : "text-amber-600")}>
                                            {truck.type}
                                        </div>
                                        <div className="text-xs font-bold text-[#202223]">{truck.material}</div>
                                    </td>
                                    <td className="px-6 py-5 text-center">
                                        <div className="inline-flex flex-col items-center">
                                            <span className="px-3 py-1 bg-[#002e25] text-white rounded font-bold font-mono text-xs shadow-md">
                                                {truck.weight}
                                            </span>
                                            <span className="text-[9px] font-bold text-[#6d7175] uppercase mt-2 tracking-widest">Verified 01:22:01</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-2 text-xs font-bold text-[#202223]">
                                            <MapPin size={14} className="text-[#008060]" /> {truck.gate}
                                        </div>
                                        <div className="flex items-center gap-2 text-[10px] font-bold text-[#6d7175] mt-2">
                                            <Clock size={12} /> {truck.time} <span className="text-[#008060]">({truck.duration})</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className={cn(
                                            "inline-flex items-center gap-2 px-3 py-1 rounded text-[9px] font-black uppercase tracking-[0.2em] border",
                                            truck.status === "Unloading" || truck.status === "Loading" ? "bg-amber-50 text-amber-700 border-amber-200" :
                                                truck.status === "Waiting" ? "bg-[#008060]/5 text-[#008060] border-[#008060]/10" :
                                                    truck.status === "Gate Out" || truck.status === "Completed" ? "bg-[#002e25]/5 text-[#002e25] border-[#002e25]/10" : "bg-[#f6f6f7] text-[#6d7175] border-[#e1e3e5]"
                                        )}>
                                            <div className={cn("w-2 h-2 rounded-full",
                                                truck.status === "Unloading" || truck.status === "Loading" ? "bg-amber-600 animate-pulse" :
                                                    truck.status === "Waiting" || truck.status === "Weighing" ? "bg-[#008060] animate-pulse" :
                                                        truck.status === "Gate Out" || truck.status === "Completed" ? "bg-[#002e25]" : "bg-[#6d7175]"
                                            )} />
                                            {truck.status}
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-right">
                                        <button className="w-8 h-8 rounded-full flex items-center justify-center text-[#babfc3] hover:text-[#002e25] hover:bg-[#f6f6f7] transition-all">
                                            <MoreVertical size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="p-4 bg-[#f6f6f7] border-t border-[#e1e3e5] flex items-center justify-between">
                    <p className="text-[10px] font-bold text-[#6d7175] uppercase tracking-[0.2em]">Active Entries: {truckData.length} of 142 total today</p>
                    <div className="flex gap-2">
                        <button className="bg-white border border-[#babfc3] text-[#202223] px-4 py-2 rounded text-[10px] font-black uppercase tracking-widest opacity-50 cursor-not-allowed shadow-sm">Previous</button>
                        <button className="bg-white border border-[#babfc3] text-[#202223] px-4 py-2 rounded text-[10px] font-black uppercase tracking-widest shadow-sm hover:bg-[#f6f6f7] transition-all">Next Node</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
