"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Truck,
    Package,
    Settings,
    LogOut,
    Menu,
    X,
    Bell,
    ChevronRight,
    Search,
    History,
    ClipboardList,
    BarChart3,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navItems = [
    { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { name: "Inventory", href: "/dashboard/stock", icon: Package },
    { name: "Trucks & Gate", href: "/dashboard/trucks", icon: Truck },
    { name: "Orders", href: "/dashboard/delivery", icon: ClipboardList },
    { name: "Analytics", href: "/dashboard/reports", icon: BarChart3 },
    { name: "Audit Logs", href: "/dashboard/activity", icon: History },
    { name: "System Settings", href: "/dashboard/settings", icon: Settings },
];

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    return (
        <div className="min-h-screen bg-[#f6f6f7] flex overflow-hidden font-sans">
            {/* Sidebar */}
            <aside
                className={cn(
                    "fixed inset-y-0 left-0 z-50 w-64 bg-[#002e25] text-white transition-all duration-300 ease-in-out lg:static lg:translate-x-0 shadow-xl",
                    !isSidebarOpen && "-translate-x-full lg:w-20"
                )}
            >
                <div className="flex flex-col h-full">
                    {/* Logo Area */}
                    <div className="h-16 flex items-center px-6 border-b border-white/10">
                        <Link href="/" className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-[#008060] rounded flex items-center justify-center shadow-lg">
                                <Package className="text-white" size={18} />
                            </div>
                            <span className={cn(
                                "text-lg font-bold tracking-tight transition-opacity",
                                !isSidebarOpen && "lg:opacity-0"
                            )}>
                                RiceOps
                            </span>
                        </Link>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
                        {navItems.map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={cn(
                                        "flex items-center gap-3 px-3 py-2.5 rounded transition-all duration-200 group relative text-sm font-semibold",
                                        isActive
                                            ? "bg-[#008060] text-white"
                                            : "text-white/60 hover:bg-white/5 hover:text-white"
                                    )}
                                >
                                    <item.icon
                                        size={20}
                                        className={cn(
                                            "transition-colors",
                                            isActive ? "text-white" : "text-white/40 group-hover:text-white"
                                        )}
                                    />
                                    <span className={cn(
                                        "truncate transition-opacity",
                                        !isSidebarOpen && "lg:hidden"
                                    )}>
                                        {item.name}
                                    </span>
                                </Link>
                            );
                        })}
                    </nav>

                    {/* User & Footer */}
                    <div className="p-4 border-t border-white/10">
                        <div className={cn(
                            "flex items-center gap-3 p-2 rounded hover:bg-white/5 transition-colors cursor-pointer",
                            !isSidebarOpen && "justify-center"
                        )}>
                            <div className="w-9 h-9 rounded bg-[#008060] flex items-center justify-center text-white text-xs font-bold">
                                AD
                            </div>
                            <div className={cn(
                                "flex-1 truncate",
                                !isSidebarOpen && "hidden"
                            )}>
                                <div className="text-xs font-bold text-white">Admin User</div>
                                <div className="text-[10px] text-white/40 uppercase font-black">Mill Admin</div>
                            </div>
                            <button className={cn(
                                "text-white/40 hover:text-white transition-colors",
                                !isSidebarOpen && "hidden"
                            )}>
                                <LogOut size={16} />
                            </button>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
                {/* Top Header */}
                <header className="h-16 bg-white border-b border-[#e1e3e5] flex items-center justify-between px-6 z-30 sticky top-0">
                    <div className="flex items-center gap-4">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                            className="text-[#6d7175] hover:text-[#002e25]"
                        >
                            <Menu size={20} />
                        </Button>
                        <div className="hidden lg:flex items-center gap-2 text-xs font-bold text-[#6d7175] uppercase tracking-widest">
                            System <ChevronRight size={14} />
                            <span className="text-[#002e25]">
                                {pathname.split('/').pop() || 'Overview'}
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="hidden md:flex items-center bg-[#f6f6f7] border border-[#e1e3e5] rounded px-3 py-1.5 w-64 focus-within:border-[#008060] transition-all group">
                            <Search size={14} className="text-[#6d7175]" />
                            <input
                                type="text"
                                placeholder="Search inventory..."
                                className="bg-transparent border-none outline-none text-xs px-2 w-full text-[#202223] placeholder:text-[#6d7175] font-semibold"
                            />
                        </div>
                        <button className="relative w-9 h-9 flex items-center justify-center rounded border border-[#e1e3e5] text-[#6d7175] hover:bg-[#f6f6f7] transition-all">
                            <Bell size={18} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-[#008060] rounded-full border-2 border-white"></span>
                        </button>
                    </div>
                </header>

                <section className="flex-1 overflow-y-auto p-4 lg:p-8">
                    <div className="max-w-7xl mx-auto">
                        {children}
                    </div>
                </section>
            </main>

            {/* Mobile Overlay */}
            <AnimatePresence>
                {!isSidebarOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsSidebarOpen(true)}
                        className="fixed inset-0 bg-[#002e25]/20 backdrop-blur-[2px] z-40 lg:hidden"
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
