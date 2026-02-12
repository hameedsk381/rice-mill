"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, Activity, Truck, Boxes } from "lucide-react";
import Link from "next/link";

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-slate-900 to-slate-800 text-white pt-20 pb-32">
            {/* Background Shapes */}
            <div className="absolute inset-0 z-0">
                <motion.div
                    animate={{ rotate: 360, scale: [1, 1.1, 1] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-40 -left-20 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl opacity-50"
                />
                <motion.div
                    animate={{ x: [0, 100, 0], y: [0, -50, 0] }}
                    transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/2 -right-40 w-[500px] h-[500px] bg-cyan-400/10 rounded-full blur-3xl opacity-40"
                />
                <motion.div
                    animate={{ rotate: -360, scale: [1, 1.2, 1] }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-0 left-1/4 w-[700px] h-[700px] bg-emerald-500/10 rounded-full blur-3xl opacity-30"
                />
            </div>

            <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-12">
                {/* Text Content */}
                <div className="md:w-1/2 text-left space-y-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="bg-blue-500/20 text-blue-300 px-4 py-1.5 rounded-full text-sm font-semibold inline-flex items-center gap-2 mb-4">
                            <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                            New Dashboard Features Available
                        </span>
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight mb-4">
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-200 to-white">
                                Modernize Your
                            </span>{" "}
                            <br />
                            <span className="text-blue-500 relative inline-block">
                                Rice Mill
                                <svg className="absolute w-full h-3 bottom-1 left-0 text-blue-500/30" viewBox="0 0 100 10" preserveAspectRatio="none">
                                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="none" />
                                </svg>
                            </span>
                        </h1>
                        <p className="text-lg md:text-xl text-slate-300 max-w-lg mb-8 leading-relaxed">
                            Streamline inventory, manage truck logistics, and optimize delivery schedules with our intuitive SaaS platform designed specifically for mill operators.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link href="/demo" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg shadow-blue-500/40 flex items-center justify-center gap-2 group">
                                Request Demo
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link href="/features" className="bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 px-8 py-3.5 rounded-full font-semibold transition-all hover:bg-opacity-80 flex items-center justify-center gap-2">
                                Explore Features
                                <ChevronRight className="w-4 h-4" />
                            </Link>
                        </div>

                        <div className="pt-8 flex items-center gap-6 text-sm text-slate-400">
                            <div className="flex -space-x-2">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="w-8 h-8 rounded-full bg-slate-700 border-2 border-slate-900 flex items-center justify-center text-xs font-bold text-slate-300">
                                        {String.fromCharCode(64 + i)}
                                    </div>
                                ))}
                            </div>
                            <p>Trusted by 50+ Modern Mills</p>
                        </div>
                    </motion.div>
                </div>

                {/* Visual Content (Dashboard Mockup) */}
                <div className="md:w-1/2 relative">
                    <motion.div
                        initial={{ opacity: 0, x: 50, rotateY: 10 }}
                        animate={{ opacity: 1, x: 0, rotateY: 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="relative perspective-1000"
                    >
                        {/* Main Card */}
                        <div className="relative bg-slate-800/80 backdrop-blur-xl border border-slate-700 rounded-2xl shadow-2xl p-6 transform rotate-y-6 hover:rotate-y-0 transition-transform duration-500">
                            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-700">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500" />
                                    <div className="w-3 h-3 rounded-full bg-amber-500" />
                                    <div className="w-3 h-3 rounded-full bg-green-500" />
                                </div>
                                <div className="text-xs text-slate-400 font-mono">dashboard.riceops.io</div>
                            </div>

                            {/* Dashboard Grid Mock */}
                            <div className="grid grid-cols-2 gap-4 mb-4">
                                <div className="bg-slate-700/50 p-4 rounded-xl border border-slate-600/50">
                                    <div className="flex items-center gap-2 mb-2 text-blue-400">
                                        <Activity size={16} />
                                        <span className="text-sm font-medium">Daily Revenue</span>
                                    </div>
                                    <div className="text-2xl font-bold text-white">₹ 4,25,000</div>
                                    <div className="text-xs text-green-400 mt-1 flex items-center gap-1">
                                        Success +12% from yesterday
                                    </div>
                                </div>
                                <div className="bg-slate-700/50 p-4 rounded-xl border border-slate-600/50">
                                    <div className="flex items-center gap-2 mb-2 text-emerald-400">
                                        <Truck size={16} />
                                        <span className="text-sm font-medium">Active Trucks</span>
                                    </div>
                                    <div className="text-2xl font-bold text-white">18</div>
                                    <div className="text-xs text-slate-400 mt-1">
                                        4 Incoming, 14 Outgoing
                                    </div>
                                </div>
                            </div>

                            {/* Table Mock */}
                            <div className="bg-slate-700/30 rounded-xl p-4 border border-slate-600/30">
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="text-sm font-semibold text-slate-300">Recent Inventory Updates</h3>
                                    <div className="text-xs text-blue-400 cursor-pointer hover:underline">View All</div>
                                </div>
                                <div className="space-y-3">
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className="flex items-center justify-between py-2 border-b border-slate-700/50 last:border-0">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
                                                    <Boxes size={14} />
                                                </div>
                                                <div>
                                                    <div className="text-xs font-medium text-slate-200">Sona Masoori Rice</div>
                                                    <div className="text-[10px] text-slate-400">Added 50 Bags</div>
                                                </div>
                                            </div>
                                            <div className="text-xs font-medium text-green-400 transform translate-x-1">
                                                +2500 kg
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="absolute -z-10 -bottom-10 -right-10 w-40 h-40 bg-blue-500 rounded-full blur-3xl opacity-20 animate-pulse" />
                        </div>

                        {/* Floating Card */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl flex items-center gap-4 z-20 border border-slate-200"
                        >
                            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                                <Truck size={20} />
                            </div>
                            <div>
                                <div className="text-xs font-semibold text-slate-500">Delivery Scheduled</div>
                                <div className="text-sm font-bold text-slate-900">Truck #KA-05-1234</div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ delay: 2, duration: 2, repeat: Infinity }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-400 flex flex-col items-center gap-2"
            >
                <span className="text-xs uppercase tracking-widest">Scroll Down</span>
                <div className="w-1 h-12 rounded-full bg-gradient-to-b from-blue-500/0 via-blue-500 to-blue-500/0" />
            </motion.div>
        </section>
    );
};

export default Hero;
