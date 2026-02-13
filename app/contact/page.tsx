"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            <section className="pt-32 pb-24">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col lg:flex-row gap-16">
                        {/* Info Block */}
                        <div className="lg:w-1/3 space-y-12">
                            <div>
                                <h1 className="text-4xl md:text-6xl font-bold text-[#002e25] tracking-tight leading-tight">
                                    Let's power <br /> your mill.
                                </h1>
                                <p className="text-lg text-[#6d7175] mt-6 leading-relaxed font-semibold">
                                    Have questions about integration? Need a custom demo for your multi-unit setup? We are here to help.
                                </p>
                            </div>

                            <div className="space-y-8">
                                <div className="flex items-center gap-6 group">
                                    <div className="w-12 h-12 rounded bg-[#f6f6f7] flex items-center justify-center text-[#008060] group-hover:bg-[#008060] group-hover:text-white transition-all">
                                        <Mail size={20} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-[#6d7175] uppercase tracking-widest">Email Us</p>
                                        <p className="font-bold text-[#002e25]">hello@riceops.io</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-6 group">
                                    <div className="w-12 h-12 rounded bg-[#f6f6f7] flex items-center justify-center text-[#008060] group-hover:bg-[#008060] group-hover:text-white transition-all">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-[#6d7175] uppercase tracking-widest">Call Support</p>
                                        <p className="font-bold text-[#002e25]">+91 98765 43210</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-6 group">
                                    <div className="w-12 h-12 rounded bg-[#f6f6f7] flex items-center justify-center text-[#008060] group-hover:bg-[#008060] group-hover:text-white transition-all">
                                        <MapPin size={20} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-[#6d7175] uppercase tracking-widest">Location</p>
                                        <p className="font-bold text-[#002e25]">Nellore Tech Hub, AP, India</p>
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 bg-[#002e25] rounded-xl text-white relative overflow-hidden">
                                <MessageCircle className="absolute -bottom-4 -right-4 opacity-10" size={120} />
                                <h4 className="text-xl font-bold mb-2">Live Support</h4>
                                <p className="text-sm opacity-60 font-semibold mb-6">Our team is available for real-time consultation during mill hours (9 AM - 7 PM).</p>
                                <button className="bg-[#008060] text-white px-6 py-2.5 rounded font-bold text-sm hover:bg-[#004c3f] transition-all">
                                    Open Web Chat
                                </button>
                            </div>
                        </div>

                        {/* Form Block */}
                        <div className="lg:w-2/3">
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="bg-[#f6f6f7] p-8 md:p-12 rounded-xl border border-[#e1e3e5]"
                            >
                                <h3 className="text-2xl font-bold text-[#002e25] mb-8">Send an Inquiry</h3>
                                <form className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-[#6d7175] uppercase tracking-widest ml-1">Full Name</label>
                                            <Input placeholder="John Doe" className="h-12 border-[#e1e3e5] bg-white focus:bg-white" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-[#6d7175] uppercase tracking-widest ml-1">Email Address</label>
                                            <Input placeholder="john@company.com" className="h-12 border-[#e1e3e5] bg-white focus:bg-white" />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-[#6d7175] uppercase tracking-widest ml-1">Mill Name</label>
                                            <Input placeholder="e.g. Sri Krishna Rice Mill" className="h-12 border-[#e1e3e5] bg-white focus:bg-white" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-[#6d7175] uppercase tracking-widest ml-1">Monthly Capacity (Tons)</label>
                                            <Input placeholder="e.g. 5,000" className="h-12 border-[#e1e3e5] bg-white focus:bg-white" />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-[#6d7175] uppercase tracking-widest ml-1">Your Message</label>
                                        <textarea
                                            placeholder="Tell us about your logistics challenges..."
                                            className="w-full min-h-[150px] p-4 rounded border border-[#e1e3e5] bg-white focus:outline-none focus:ring-1 focus:ring-[#008060] transition-all text-sm font-semibold"
                                        />
                                    </div>

                                    <button className="w-full py-4 bg-[#008060] hover:bg-[#004c3f] text-white font-bold rounded transition-all flex items-center justify-center gap-2 group">
                                        Send Message <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                    </button>
                                </form>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
