"use client";

import React, { useState } from "react";
import {
    TrendingUp,
    TrendingDown,
    Truck,
    Package,
    AlertCircle,
    ShoppingBag,
    Users,
    Calendar,
    Clock,
    Plus,
    Download,
    ChevronDown,
    ArrowUpRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const stats = [
    { name: "Global Paddy Stock", value: "4,820 Tons", change: "+12.5%", trend: "up", icon: Package, color: "text-[#008060]" },
    { name: "Projected Revenue", value: "₹ 82.4 L", change: "+8.2%", trend: "up", icon: ShoppingBag, color: "text-[#008060]" },
    { name: "Live Logistics", value: "24 Trucks", change: "+4 currently", trend: "up", icon: Truck, color: "text-amber-600" },
    { name: "Mill Efficiency", value: "94.2%", change: "+2.1%", trend: "up", icon: TrendingUp, color: "text-[#002e25]" },
];

const recentActivity = [
    { id: 1, type: "stock", title: "Paddy Intake", desc: "TR-402 unloaded 15T Sona Masoori", time: "10:45 AM", user: "G. Warden" },
    { id: 2, type: "delivery", title: "Rice Dispatched", desc: "Order #901 headed to Chennai Port", time: "10:15 AM", user: "S. Weigh" },
    { id: 3, type: "alert", title: "Critical Stock", desc: "Silo #4 Grade B below minimum threshold", time: "09:30 AM", user: "System" },
    { id: 4, type: "truck", title: "Gate Entry", desc: "TN-22-AX-9988 checked in at Gate 1", time: "09:12 AM", user: "G. Warden" },
    { id: 5, type: "stock", title: "Quality Check", desc: "Batch #882 sample passed grading", time: "08:45 AM", user: "Q. Officer" },
    { id: 6, type: "delivery", title: "Export Scheduled", desc: "20T Basmati to Vizag Port", time: "08:15 AM", user: "Admin" },
];

const yieldProjections = [
    { label: "Feb 07", paddy: 45, rice: 30 },
    { label: "Feb 08", paddy: 65, rice: 42 },
    { label: "Feb 09", paddy: 35, rice: 24 },
    { label: "Feb 10", paddy: 85, rice: 58 },
    { label: "Feb 11", paddy: 55, rice: 38 },
    { label: "Feb 12", paddy: 75, rice: 52 },
    { label: "Feb 13", paddy: 95, rice: 64 },
];

const quickActions = [
    { name: "Gate Entry", icon: Truck, color: "bg-[#002e25]" },
    { name: "Daily Weighing", icon: Package, color: "bg-[#008060]" },
    { name: "Sale Quotation", icon: ShoppingBag, color: "bg-[#008060]" },
    { name: "Milling Report", icon: TrendingUp, color: "bg-[#002e25]" },
];

export default function DashboardOverview() {
    return (
        <div className="space-y-8 animate-in fade-in duration-500 pb-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h1 className="text-2xl font-bold text-[#002e25] tracking-tight">Executive Terminal</h1>
                    <p className="text-sm font-semibold text-[#6d7175] mt-1">Real-time telemetry and operational intelligence for the rice mill.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="hidden sm:flex items-center gap-2 bg-white border border-[#e1e3e5] rounded px-4 py-2 shadow-sm">
                        <Calendar size={14} className="text-[#6d7175]" />
                        <span className="text-xs font-bold text-[#202223]">Terminal Time: Feb 13, 12:05 PM</span>
                        <ChevronDown size={14} className="text-[#6d7175]" />
                    </div>
                    <button className="bg-[#008060] text-white px-5 py-2.5 rounded font-bold text-sm hover:bg-[#004c3f] transition-all flex items-center gap-2 shadow-sm">
                        <Plus size={16} /> New Record
                    </button>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {quickActions.map((action) => (
                    <button
                        key={action.name}
                        className="flex flex-col items-center justify-center p-6 bg-white border border-[#e1e3e5] rounded-lg shadow-sm hover:shadow-md transition-all group"
                    >
                        <div className={cn("w-12 h-12 rounded flex items-center justify-center text-white mb-4 transition-transform group-hover:scale-110", action.color)}>
                            <action.icon size={24} />
                        </div>
                        <span className="text-xs font-bold text-[#202223] uppercase tracking-widest">{action.name}</span>
                    </button>
                ))}
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <div key={stat.name} className="bg-white border border-[#e1e3e5] p-6 rounded-lg shadow-sm group hover:border-[#008060] transition-all">
                        <div className="flex justify-between items-start mb-6">
                            <stat.icon className={stat.color} size={20} />
                            <div className={cn(
                                "text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-widest",
                                stat.trend === "up" ? "bg-[#008060]/10 text-[#008060]" :
                                    stat.trend === "down" ? "bg-red-50 text-red-600" : "bg-gray-100 text-gray-600"
                            )}>
                                {stat.change}
                            </div>
                        </div>
                        <h3 className="text-2xl font-bold text-[#002e25] leading-none mb-2 tracking-tight">{stat.value}</h3>
                        <p className="text-[10px] font-bold text-[#6d7175] uppercase tracking-[0.2em]">{stat.name}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Trends Card */}
                <div className="lg:col-span-2 bg-white border border-[#e1e3e5] rounded-lg shadow-sm flex flex-col overflow-hidden">
                    <div className="p-6 border-b border-[#e1e3e5] flex justify-between items-center bg-[#f6f6f7]/30">
                        <div>
                            <h2 className="text-lg font-bold text-[#002e25] tracking-tight">Yield & Production Terminal</h2>
                            <p className="text-[10px] font-bold text-[#6d7175] uppercase tracking-widest mt-1 text-left">Real-time paddy processing efficiency</p>
                        </div>
                        <div className="flex bg-white border border-[#e1e3e5] p-1 rounded gap-1 shadow-sm">
                            <button className="px-3 py-1 text-[10px] font-bold bg-[#002e25] text-white rounded">Cycle Analysis</button>
                            <button className="px-3 py-1 text-[10px] font-bold text-[#6d7175]">Global Aggregate</button>
                        </div>
                    </div>
                    <div className="p-10 flex-1 bg-white">
                        <div className="h-[280px] flex items-end justify-between gap-6">
                            {yieldProjections.map((data, i) => (
                                <div key={i} className="flex-1 flex flex-col items-center group relative h-full justify-end">
                                    <div className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all z-20 pointer-events-none">
                                        <div className="bg-[#002e25] text-white px-3 py-2 rounded text-[10px] font-bold shadow-xl whitespace-nowrap">
                                            Yield: {data.rice}T / Paddy: {data.paddy}T
                                        </div>
                                        <div className="w-2 h-2 bg-[#002e25] rotate-45 mx-auto -mt-1" />
                                    </div>
                                    <div className="w-full flex gap-1 items-end h-[240px]">
                                        <motion.div
                                            initial={{ height: 0 }}
                                            animate={{ height: `${data.paddy}%` }}
                                            className="flex-1 bg-[#008060]/10 border-x border-t border-[#008060]/30 rounded-t relative overflow-hidden"
                                        >
                                            <div className="absolute bottom-0 left-0 right-0 bg-[#008060]/40 h-full" />
                                        </motion.div>
                                        <motion.div
                                            initial={{ height: 0 }}
                                            animate={{ height: `${data.rice}%` }}
                                            className="flex-1 bg-[#002e25] rounded-t shadow-lg"
                                        />
                                    </div>
                                    <span className="text-[10px] font-black text-[#6d7175] mt-6 uppercase tracking-widest">{data.label}</span>
                                </div>
                            ))}
                        </div>
                        <div className="mt-12 flex justify-center gap-8 border-t border-[#f6f6f7] pt-6">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 bg-[#008060]/40 rounded-sm" />
                                <span className="text-[10px] font-bold text-[#6d7175] uppercase tracking-widest text-left">Paddy Intake (Tons)</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 bg-[#002e25] rounded-sm" />
                                <span className="text-[10px] font-bold text-[#6d7175] uppercase tracking-widest text-left">Milled Output (Tons)</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Activity Feed */}
                <div className="bg-white border border-[#e1e3e5] rounded-lg shadow-sm flex flex-col overflow-hidden">
                    <div className="p-6 border-b border-[#e1e3e5] flex justify-between items-center bg-[#f6f6f7]/30">
                        <h2 className="text-lg font-bold text-[#002e25] tracking-tight">System Feed</h2>
                        <button className="text-[10px] font-bold text-[#008060] hover:underline uppercase tracking-widest">Full Audit</button>
                    </div>
                    <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-white">
                        {recentActivity.map((activity) => (
                            <div key={activity.id} className="flex gap-5 group">
                                <div className={cn(
                                    "w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border transition-all group-hover:rotate-6",
                                    activity.type === "stock" ? "bg-[#008060]/10 text-[#008060] border-[#008060]/30" :
                                        activity.type === "alert" ? "bg-red-50 text-red-600 border-red-200" :
                                            "bg-[#002e25]/5 text-[#002e25] border-[#002e25]/10"
                                )}>
                                    <Clock size={16} />
                                </div>
                                <div className="space-y-1 flex-1">
                                    <div className="flex justify-between items-start">
                                        <h4 className="text-sm font-bold text-[#202223] tracking-tight">{activity.title}</h4>
                                        <ArrowUpRight size={12} className="text-[#babfc3] group-hover:text-[#008060] transition-colors" />
                                    </div>
                                    <p className="text-xs font-semibold text-[#6d7175] leading-relaxed">{activity.desc}</p>
                                    <div className="flex items-center gap-2 pt-1 border-t border-[#f6f6f7] mt-2">
                                        <span className="text-[9px] font-bold text-[#6d7175] uppercase tracking-widest">{activity.time}</span>
                                        <span className="w-1 h-1 rounded-full bg-[#babfc3]" />
                                        <span className="text-[9px] font-bold text-[#008060] uppercase tracking-widest">{activity.user}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
