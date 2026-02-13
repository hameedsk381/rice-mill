"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldCheck, Package, Lock, Mail, ArrowRight, CheckCircle2 } from "lucide-react";

export default function LoginPage() {
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setTimeout(() => {
            window.location.href = "/dashboard";
        }, 1500);
    };

    return (
        <main className="min-h-screen grid lg:grid-cols-2 bg-white">
            {/* Left Side: Branding & Info */}
            <div className="hidden lg:flex flex-col justify-between p-16 bg-[#002e25] text-white relative overflow-hidden">
                <div className="relative z-10">
                    <Link href="/" className="flex items-center gap-3 mb-24">
                        <div className="w-10 h-10 bg-[#008060] rounded flex items-center justify-center shadow-lg">
                            <Package className="text-white" size={24} />
                        </div>
                        <span className="text-2xl font-bold tracking-tight">RiceOps</span>
                    </Link>

                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="max-w-md"
                    >
                        <h1 className="text-5xl font-bold tracking-tight leading-tight mb-8">
                            Unifying your <br /> mill operations.
                        </h1>
                        <p className="text-white/60 text-xl leading-relaxed mb-12">
                            Secure access to the RiceOps terminal for high-volume logistics, inventory management, and executive control.
                        </p>

                        <div className="space-y-6">
                            {[
                                "Enterprise-grade security (SOC2 Compliant)",
                                "Hardware-integrated authentication",
                                "Real-time audit logging enabled"
                            ].map((feature, i) => (
                                <div key={i} className="flex items-center gap-3 text-sm font-semibold text-[#008060]">
                                    <CheckCircle2 size={18} /> {feature}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                <div className="relative z-10 pt-16 border-t border-white/10">
                    <p className="text-xs font-bold text-white/40 uppercase tracking-widest">
                        RiceOps Unified Kernel v2.4.0 — Global Node 01
                    </p>
                </div>

                {/* Decorative background flair */}
                <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#008060]/10 rounded-full blur-[120px] translate-y-1/2 translate-x-1/2" />
            </div>

            {/* Right Side: Login Form */}
            <div className="flex flex-col justify-center items-center p-8 md:p-16">
                <div className="w-full max-w-md">
                    <div className="lg:hidden flex items-center gap-2 mb-12">
                        <div className="w-8 h-8 bg-[#008060] rounded flex items-center justify-center text-white font-bold">R</div>
                        <span className="text-xl font-bold text-[#002e25]">RiceOps</span>
                    </div>

                    <div className="mb-10 text-center lg:text-left">
                        <h2 className="text-3xl font-bold text-[#002e25] tracking-tight mb-2">System Login</h2>
                        <p className="text-[#6d7175] font-semibold">Authentication required for terminal access.</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-[#6d7175] uppercase tracking-[0.2em] ml-1">Terminal ID / Email</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#babfc3]" size={18} />
                                <input
                                    required
                                    type="email"
                                    placeholder="admin@riceops.com"
                                    className="w-full pl-12 pr-4 py-4 bg-[#f6f6f7] border border-[#e1e3e5] rounded font-semibold text-[#202223] outline-none focus:border-[#008060] focus:bg-white transition-all"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center ml-1">
                                <label className="text-[10px] font-bold text-[#6d7175] uppercase tracking-[0.2em]">Secure Password</label>
                                <button type="button" className="text-[10px] font-bold text-[#008060] hover:underline uppercase tracking-widest">Forgot?</button>
                            </div>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#babfc3]" size={18} />
                                <input
                                    required
                                    type="password"
                                    placeholder="••••••••••••"
                                    className="w-full pl-12 pr-4 py-4 bg-[#f6f6f7] border border-[#e1e3e5] rounded font-semibold text-[#202223] outline-none focus:border-[#008060] focus:bg-white transition-all"
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-3 py-2">
                            <input type="checkbox" id="remember" className="w-4 h-4 rounded border-[#e1e3e5] text-[#008060] focus:ring-[#008060]" />
                            <label htmlFor="remember" className="text-xs font-semibold text-[#6d7175]">Trust this terminal for 30 days</label>
                        </div>

                        <button
                            disabled={isLoading}
                            className="w-full bg-[#008060] hover:bg-[#004c3f] disabled:bg-[#babfc3] text-white py-4 rounded font-bold text-lg transition-all shadow-xl flex items-center justify-center gap-3 group"
                        >
                            {isLoading ? (
                                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    Authorize Access <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-12 p-6 bg-[#f6f6f7] rounded-xl border border-[#e1e3e5] flex items-start gap-4">
                        <ShieldCheck className="text-[#008060] shrink-0" size={20} />
                        <p className="text-xs font-semibold text-[#6d7175] leading-relaxed">
                            This is a secure system. All login attempts, IP addresses, and session activities are recorded in the global audit rail.
                        </p>
                    </div>

                    <div className="mt-12 text-center">
                        <p className="text-sm font-semibold text-[#6d7175]">
                            Interested in a custom deployment? <Link href="/contact" className="text-[#008060] font-bold hover:underline">Request a demo</Link>
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
}
