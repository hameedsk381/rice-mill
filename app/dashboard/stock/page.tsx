"use client";

import React, { useState } from "react";
import {
    Search,
    Filter,
    Plus,
    Package,
    ArrowUp,
    ArrowDown,
    ArrowRight,
    Wheat,
    Leaf,
    BarChart3,
    AlertTriangle,
} from "lucide-react";
import { motion } from "framer-motion";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const stockOverview = [
    { title: "Raw Paddy Stock", value: "3,450T", icon: Wheat, color: "text-[#008060]", bg: "bg-[#008060]/5" },
    { title: "Milled Rice", value: "1,240T", icon: Package, color: "text-[#002e25]", bg: "bg-[#002e25]/5" },
    { title: "By-Products", value: "480T", icon: Leaf, color: "text-amber-600", bg: "bg-amber-50" },
    { title: "Inventory Value", value: "₹ 1.4 Cr", icon: BarChart3, color: "text-[#008060]", bg: "bg-[#008060]/5" },
];

const inventoryData = [
    { id: 1, name: "Sona Masoori (Raw Paddy)", category: "Paddy", stock: 4200, capacity: 5000, unit: "Bags", status: "Healthy", silo: "SILO 01" },
    { id: 2, name: "Basmati Premium (Grade A)", category: "Rice", stock: 850, capacity: 1000, unit: "Bags", status: "Healthy", silo: "RESERVE A" },
    { id: 3, name: "Broken Rice (Fine)", category: "Rice", stock: 80, capacity: 500, unit: "Tons", status: "Critical", silo: "BIN 04" },
    { id: 4, name: "Rice Bran (Organic)", category: "By-products", stock: 240, capacity: 500, unit: "Kg", status: "Healthy", silo: "SEC 09" },
    { id: 5, name: "Steam Rice (Polished)", category: "Rice", stock: 450, capacity: 1000, unit: "Bags", status: "Low Stock", silo: "WAREHOUSE B" },
    { id: 6, name: "Super Gold Paddy", category: "Paddy", stock: 1200, capacity: 5000, unit: "Bags", status: "Low Stock", silo: "SILO 02" },
    { id: 7, name: "Parboiled Rice", category: "Rice", stock: 780, capacity: 1000, unit: "Bags", status: "Healthy", silo: "WAREHOUSE C" },
    { id: 8, name: "Rice Husk", category: "By-products", stock: 150, capacity: 200, unit: "Tons", status: "Healthy", silo: "EXT 01" },
    { id: 9, name: "Black Rice (Organic)", category: "Rice", stock: 45, capacity: 100, unit: "Bags", status: "Low Stock", silo: "SPEC 01" },
];

export default function StockManagementPage() {
    const [activeCategory, setActiveCategory] = useState("All");
    const categories = ["All", "Rice", "Paddy", "By-products"];

    const filteredData = activeCategory === "All"
        ? inventoryData
        : inventoryData.filter(item => item.category === activeCategory);

    return (
        <div className="space-y-8 animate-in fade-in duration-500 pb-12">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                <div>
                    <h1 className="text-2xl font-bold text-[#002e25] tracking-tight">Inventory Intelligence</h1>
                    <p className="text-sm font-semibold text-[#6d7175] mt-1">Unified oversight of mill storage and silo capacities across all units.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="bg-white border border-[#babfc3] hover:bg-[#f6f6f7] text-[#202223] px-4 py-2 rounded font-bold text-xs flex items-center gap-2 transition-all">
                        <ArrowDown size={14} /> Record Intake
                    </button>
                    <button className="bg-[#008060] text-white px-5 py-2.5 rounded font-bold text-xs hover:bg-[#004c3f] transition-all flex items-center gap-2 shadow-sm">
                        <Plus size={16} /> New Asset Type
                    </button>
                </div>
            </div>

            {/* Overview Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {stockOverview.map((item) => (
                    <div key={item.title} className="bg-white border border-[#e1e3e5] p-6 rounded-lg shadow-sm flex items-center gap-4 group hover:border-[#008060] transition-all cursor-default">
                        <div className={cn("w-12 h-12 rounded flex items-center justify-center shrink-0 transition-transform group-hover:scale-110", item.bg, item.color)}>
                            <item.icon size={24} />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-[#6d7175] uppercase tracking-widest">{item.title}</p>
                            <div className="text-2xl font-bold text-[#002e25] mt-1 tracking-tight">{item.value}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Inventory Controls */}
            <div className="bg-white border border-[#e1e3e5] rounded-lg shadow-sm overflow-hidden">
                <div className="p-4 border-b border-[#e1e3e5] flex flex-col lg:flex-row gap-4 lg:items-center justify-between bg-[#f6f6f7]/30">
                    <div className="flex bg-white border border-[#e1e3e5] p-1 rounded gap-1 w-full lg:w-auto overflow-x-auto shadow-sm">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={cn(
                                    "px-4 py-2 text-xs font-bold rounded transition-all whitespace-nowrap",
                                    activeCategory === cat ? "bg-[#002e25] text-white shadow-sm" : "text-[#6d7175] hover:text-[#202223]"
                                )}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="flex gap-2">
                        <div className="relative flex-1 md:w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6d7175]" size={14} />
                            <input
                                placeholder="Search inventory logs or silos..."
                                className="pl-9 h-10 w-full text-xs font-semibold border border-[#e1e3e5] rounded bg-white focus:border-[#008060] outline-none transition-all shadow-sm"
                            />
                        </div>
                        <button className="bg-white border border-[#babfc3] hover:bg-[#f6f6f7] text-[#202223] px-3 py-2 rounded font-bold text-xs flex items-center gap-2 shadow-sm">
                            <Filter size={14} /> Filter
                        </button>
                    </div>
                </div>

                {/* Stock Grid */}
                <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 bg-white">
                    {filteredData.map((item) => (
                        <div key={item.id} className="bg-white border border-[#e1e3e5] rounded-lg shadow-sm hover:shadow-md hover:border-[#008060] transition-all group p-6">
                            <div className="flex justify-between items-start mb-6">
                                <div className={cn(
                                    "w-10 h-10 rounded flex items-center justify-center text-white shadow-sm transition-transform group-hover:rotate-6",
                                    item.category === "Paddy" ? "bg-amber-500" : item.category === "Rice" ? "bg-[#008060]" : "bg-[#002e25]"
                                )}>
                                    {item.category === "Paddy" ? <Wheat size={20} /> : item.category === "Rice" ? <Package size={20} /> : <Leaf size={20} />}
                                </div>
                                <div className={cn(
                                    "text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-widest",
                                    item.status === "Critical" ? "bg-red-50 text-red-700" :
                                        item.status === "Low Stock" ? "bg-amber-50 text-amber-700" : "bg-[#008060]/10 text-[#008060]"
                                )}>
                                    {item.status}
                                </div>
                            </div>

                            <h3 className="text-sm font-bold text-[#202223] truncate tracking-tight">{item.name}</h3>
                            <p className="text-[10px] font-bold text-[#6d7175] mt-1 uppercase tracking-[0.2em] leading-none">{item.category} • {item.silo}</p>

                            <div className="mt-8 space-y-3">
                                <div className="flex justify-between items-end">
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-2xl font-bold text-[#002e25] tracking-tighter">{item.stock.toLocaleString()}</span>
                                        <span className="text-[10px] font-bold text-[#6d7175] uppercase">{item.unit}</span>
                                    </div>
                                    <span className="text-[10px] font-bold text-[#6d7175] uppercase tracking-widest">CAPACITY: {item.capacity.toLocaleString()}</span>
                                </div>
                                <div className="h-2 w-full bg-[#f6f6f7] rounded-full overflow-hidden border border-[#e1e3e5]/50">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${(item.stock / item.capacity) * 100}%` }}
                                        className={cn(
                                            "h-full rounded-full",
                                            item.status === "Critical" ? "bg-red-500" :
                                                item.status === "Low Stock" ? "bg-amber-500" : "bg-[#008060]"
                                        )}
                                    />
                                </div>
                            </div>

                            <div className="mt-8 pt-6 border-t border-[#f6f6f7] flex items-center justify-between opacity-50 group-hover:opacity-100 transition-all">
                                <button className="text-[10px] font-bold text-[#008060] hover:underline flex items-center gap-1 uppercase tracking-widest">
                                    Audit History <ArrowRight size={12} />
                                </button>
                                <button className="bg-[#f6f6f7] hover:bg-[#e1e3e5] text-[#202223] px-3 py-1.5 rounded text-[10px] font-bold uppercase tracking-widest">
                                    Adjust
                                </button>
                            </div>
                        </div>
                    ))}

                    <button className="border-2 border-dashed border-[#e1e3e5] bg-[#f6f6f7]/20 rounded-lg flex flex-col items-center justify-center p-12 hover:border-[#008060] hover:bg-[#008060]/5 transition-all text-[#6d7175] hover:text-[#008060] group min-h-[280px]">
                        <Plus size={32} className="mb-4 group-hover:scale-110 transition-transform" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Map New Storage Area</span>
                    </button>
                </div>
            </div>

            {/* Quick Insights */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12">
                <div className="md:col-span-2 bg-white border border-[#e1e3e5] p-8 rounded-lg shadow-sm relative overflow-hidden group hover:border-[#008060] transition-all">
                    <BarChart3 size={120} className="absolute -bottom-4 -right-4 opacity-5 pointer-events-none text-[#002e25] group-hover:scale-110 transition-transform" />
                    <h2 className="text-lg font-bold text-[#002e25] mb-2 tracking-tight">Silo Optimization Metrics</h2>
                    <p className="text-sm font-semibold text-[#6d7175] mb-8">Spatial utilization across global milling nodes.</p>
                    <div className="h-48 flex items-center justify-center border border-dashed border-[#e1e3e5] bg-[#f6f6f7]/30 rounded-xl text-[10px] font-bold text-[#6d7175] uppercase tracking-[0.4em]">
                        Performance Telemetry Stream...
                    </div>
                </div>

                <div className="bg-[#002e25] p-8 rounded-lg shadow-xl text-white">
                    <h2 className="text-lg font-bold mb-6 tracking-tight">Critical Alerts</h2>
                    <div className="space-y-4">
                        <div className="p-4 bg-white/10 border border-white/10 rounded flex gap-4 backdrop-blur-sm">
                            <AlertTriangle className="text-amber-400 shrink-0" size={20} />
                            <div>
                                <p className="text-xs font-bold text-white">Capacity Breach Alert</p>
                                <p className="text-[9px] font-semibold text-white/60 mt-1 uppercase tracking-widest">SILO #4 AT 94%. IMMEDIATE AUDIT RECOMMENDED.</p>
                            </div>
                        </div>
                        <div className="p-4 bg-[#008060] rounded flex gap-4 shadow-lg">
                            <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-white text-[10px] font-bold">!</div>
                            <div>
                                <p className="text-xs font-bold text-white">Scheduled Maintenance</p>
                                <p className="text-[9px] font-semibold text-white/80 mt-1 uppercase tracking-widest">PHYSICAL STOCK VERIFICATION IN 24H.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
