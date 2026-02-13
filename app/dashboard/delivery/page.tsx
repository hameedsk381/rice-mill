"use client";

import React, { useState } from "react";
import {
    Plus,
    Search,
    Filter,
    Truck,
    MapPin,
    Clock,
    CheckCircle2,
    Clock3,
    Download,
    MoreVertical,
    Building2,
} from "lucide-react";
import { cn } from "@/lib/utils";

const deliveryData = [
    { id: "DEL-401", customer: "Metro Hypermarket", location: "Hyderabad", items: "12T Sona Masoori", status: "In Transit", driver: "R. Kumar", time: "12:30 PM", gate: "BAY 2", priority: "High" },
    { id: "DEL-402", customer: "Royal Exports", location: "Vizag Port", items: "20T Raw Rice", status: "Scheduled", driver: "P. Sharma", time: "02:00 PM", gate: "BAY 1", priority: "Standard" },
    { id: "DEL-403", customer: "Local Mandi", location: "Nellore", items: "5T Broken Rice", status: "Delivered", driver: "S. Ali", time: "09:00 AM", gate: "BAY 3", priority: "Standard" },
    { id: "DEL-404", customer: "Big Basket Hub", location: "Bangalore", items: "10T Steam Rice", status: "Cancelled", driver: "N/A", time: "N/A", gate: "N/A", priority: "Low" },
    { id: "DEL-405", customer: "Spencers Retail", location: "Chennai", items: "8T Basmati", status: "Loading", driver: "V. Singh", time: "12:55 PM", gate: "BAY 4", priority: "Critical" },
    { id: "DEL-406", customer: "Food Corp India", location: "Ambala", items: "40T Paddy", status: "Scheduled", driver: "K. Reddy", time: "04:30 PM", gate: "BAY 2", priority: "High" },
];

export default function DeliveryModulePage() {
    const [activeStatus, setActiveStatus] = useState("All");
    const statuses = ["All", "Scheduled", "Loading", "In Transit", "Delivered"];

    return (
        <div className="space-y-8 animate-in fade-in duration-500 pb-12">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                <div>
                    <h1 className="text-2xl font-bold text-[#002e25] tracking-tight">Distribution & Fulfillment</h1>
                    <p className="text-sm font-semibold text-[#6d7175] mt-1">Strategic oversight of global distribution, logistics manifesting, and carrier sync.</p>
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <button className="bg-white border border-[#babfc3] hover:bg-[#f6f6f7] text-[#202223] px-4 py-2 rounded font-bold text-xs flex items-center gap-2 transition-all shadow-sm">
                        <Download size={14} /> Manifest Global Export
                    </button>
                    <button className="bg-[#008060] text-white px-5 py-2.5 rounded font-bold text-xs hover:bg-[#004c3f] transition-all flex items-center gap-2 shadow-sm">
                        <Plus size={16} /> New Shipment
                    </button>
                </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: "Pending Fulfillment", value: "14", icon: Clock3, color: "text-amber-600", bg: "bg-amber-50" },
                    { label: "Global In-Transit", value: "26", icon: Truck, color: "text-[#008060]", bg: "bg-[#008060]/5" },
                    { label: "Delivered (MoM)", value: "1,244", icon: CheckCircle2, color: "text-[#002e25]", bg: "bg-[#002e25]/5" },
                    { label: "External Carriers", value: "18", icon: Building2, color: "text-[#008060]", bg: "bg-[#008060]/5" },
                ].map((m) => (
                    <div key={m.label} className="bg-white border border-[#e1e3e5] p-6 rounded-lg shadow-sm flex items-center justify-between group hover:border-[#008060] transition-all cursor-default">
                        <div>
                            <p className="text-[10px] font-black text-[#6d7175] uppercase tracking-widest leading-none">{m.label}</p>
                            <div className="text-2xl font-bold text-[#002e25] mt-3 tracking-tight">{m.value}</div>
                        </div>
                        <div className={cn("w-12 h-12 rounded flex items-center justify-center transition-transform group-hover:scale-110", m.bg, m.color)}>
                            <m.icon size={22} />
                        </div>
                    </div>
                ))}
            </div>

            {/* List Table */}
            <div className="bg-white border border-[#e1e3e5] rounded-lg shadow-sm overflow-hidden">
                <div className="p-4 border-b border-[#e1e3e5] flex flex-col lg:flex-row gap-4 items-center justify-between bg-[#f6f6f7]/30">
                    <div className="flex bg-white border border-[#e1e3e5] p-1 rounded gap-1 w-full lg:w-auto overflow-x-auto shadow-sm">
                        {statuses.map((s) => (
                            <button
                                key={s}
                                onClick={() => setActiveStatus(s)}
                                className={cn(
                                    "px-4 py-2 text-xs font-bold rounded transition-all whitespace-nowrap",
                                    activeStatus === s ? "bg-[#002e25] text-white shadow-sm" : "text-[#6d7175] hover:text-[#202223]"
                                )}
                            >
                                {s}
                            </button>
                        ))}
                    </div>

                    <div className="flex gap-2">
                        <div className="relative flex-1 md:w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6d7175]" size={14} />
                            <input
                                placeholder="Search client or manifest..."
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
                                <th className="px-6 py-4 text-[10px] font-black text-[#6d7175] uppercase tracking-widest">Global Ref</th>
                                <th className="px-6 py-4 text-[10px] font-black text-[#6d7175] uppercase tracking-widest">Consignee & Route</th>
                                <th className="px-6 py-4 text-[10px] font-black text-[#6d7175] uppercase tracking-widest text-center">Fulfillment Index</th>
                                <th className="px-6 py-4 text-[10px] font-black text-[#6d7175] uppercase tracking-widest text-center">Assigned carrier</th>
                                <th className="px-6 py-4 text-[10px] font-black text-[#6d7175] uppercase tracking-widest">Global Status</th>
                                <th className="px-6 py-4"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#e1e3e5]">
                            {deliveryData.map((del) => (
                                <tr key={del.id} className="group hover:bg-[#f6f6f7]/50 transition-colors">
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg bg-[#008060]/10 text-[#008060] flex items-center justify-center font-bold text-[10px] transition-transform group-hover:rotate-6">
                                                {del.id.split('-')[0]}
                                            </div>
                                            <span className="text-xs font-bold text-[#202223] font-mono tracking-tighter">{del.id}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex flex-col">
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm font-bold text-[#002e25] tracking-tight">{del.customer}</span>
                                                <span className={cn(
                                                    "text-[8px] px-1 rounded uppercase font-black",
                                                    del.priority === "Critical" ? "bg-red-500 text-white" :
                                                        del.priority === "High" ? "bg-amber-500 text-white" : "bg-[#f6f6f7] text-[#6d7175]"
                                                )}>{del.priority}</span>
                                            </div>
                                            <span className="text-[10px] font-bold text-[#6d7175] mt-1 flex items-center gap-1 uppercase tracking-widest">
                                                <MapPin size={12} className="text-[#008060]" /> {del.location}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-center">
                                        <div className="inline-flex flex-col items-center">
                                            <span className="px-4 py-1 bg-white border border-[#e1e3e5] rounded font-bold text-xs text-[#202223] shadow-sm">
                                                {del.items}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-center">
                                        <div className="text-xs font-bold text-[#202223] tracking-tight">{del.driver}</div>
                                        <div className="text-[10px] font-bold text-[#6d7175] uppercase tracking-widest mt-1">{del.gate} TERMINAL</div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex flex-col gap-2">
                                            <div className={cn(
                                                "w-fit px-3 py-1 rounded text-[9px] font-black uppercase tracking-[0.2em] border",
                                                del.status === "In Transit" ? "bg-[#008060]/5 text-[#008060] border-[#008060]/10" :
                                                    del.status === "Scheduled" || del.status === "Loading" ? "bg-amber-50 text-amber-700 border-amber-200" :
                                                        del.status === "Delivered" ? "bg-[#002e25]/5 text-[#002e25] border-[#002e25]/10" : "bg-red-50 text-red-700 border-red-200"
                                            )}>
                                                {del.status}
                                            </div>
                                            <span className="text-[10px] font-bold text-[#6d7175] flex items-center gap-2 uppercase tracking-widest">
                                                <Clock size={12} /> {del.time}
                                            </span>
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

                {deliveryData.length === 0 && (
                    <div className="p-24 flex flex-col items-center justify-center text-center bg-[#f6f6f7]/10">
                        <div className="w-20 h-20 bg-[#e1e3e5] rounded-full flex items-center justify-center mb-8 text-[#6d7175]">
                            <Truck size={40} />
                        </div>
                        <h3 className="text-xl font-bold text-[#002e25] tracking-tight">Zero distribution manifests recorded</h3>
                        <p className="text-sm font-semibold text-[#6d7175] mt-2 max-w-xs">Initialize your first global distribution cycle to begin system telemetry.</p>
                        <button className="mt-10 bg-[#008060] text-white px-10 py-4 rounded font-bold text-sm hover:bg-[#004c3f] transition-all shadow-xl">Initiate Distribution Order</button>
                    </div>
                )}
            </div>
        </div>
    );
}
