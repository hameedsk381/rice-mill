"use client";

import Link from "next/link";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
    const footerLinks = {
        Solution: [
            { name: "Inventory Control", href: "/features" },
            { name: "Logistics Sync", href: "/features" },
            { name: "Analytics Dashboard", href: "/features" },
            { name: "Enterprise Integration", href: "/features" }
        ],
        Company: [
            { name: "About RiceOps", href: "/about" },
            { name: "Success Stories", href: "/testimonials" },
            { name: "Careers", href: "#" },
            { name: "Contact Us", href: "/contact" }
        ],
        Resources: [
            { name: "Help Center", href: "#" },
            { name: "Mill Mastery Blog", href: "#" },
            { name: "Operations Guide", href: "#" },
            { name: "API Documentation", href: "#" }
        ],
        Legal: [
            { name: "Terms of Service", href: "#" },
            { name: "Privacy Policy", href: "#" },
            { name: "Security Audit", href: "#" }
        ]
    };

    return (
        <footer className="bg-white border-t border-[#e1e3e5] pt-20 pb-10">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12 mb-20">
                    <div className="col-span-2 lg:col-span-1 space-y-6">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-[#008060] rounded flex items-center justify-center text-white font-bold">R</div>
                            <span className="text-xl font-bold text-[#002e25] tracking-tight">RiceOps</span>
                        </Link>
                        <p className="text-sm text-[#6d7175] font-medium leading-relaxed max-w-xs">
                            The world's most trusted milling management platform. Designed for high-volume efficiency and real-time visibility.
                        </p>
                        <div className="flex gap-4">
                            <Twitter size={20} className="text-[#6d7175] hover:text-[#008060] cursor-pointer" />
                            <Linkedin size={20} className="text-[#6d7175] hover:text-[#008060] cursor-pointer" />
                            <Facebook size={20} className="text-[#6d7175] hover:text-[#008060] cursor-pointer" />
                            <Instagram size={20} className="text-[#6d7175] hover:text-[#008060] cursor-pointer" />
                        </div>
                    </div>

                    {Object.entries(footerLinks).map(([title, links]) => (
                        <div key={title}>
                            <h4 className="text-xs font-bold text-[#202223] uppercase tracking-[0.15em] mb-6">{title}</h4>
                            <ul className="space-y-4">
                                {links.map((link) => (
                                    <li key={link.name}>
                                        <Link href={link.href} className="text-sm font-semibold text-[#6d7175] hover:text-[#008060] transition-colors">
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="pt-8 border-t border-[#e1e3e5] flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-sm text-[#6d7175] font-medium">
                        &copy; 2026 RiceOps Enterprise Solution. Built for the future of global supply chains.
                    </p>
                    <div className="flex gap-8 text-xs font-bold text-[#6d7175]">
                        <Link href="#" className="hover:text-[#008060]">Status Dashboard</Link>
                        <Link href="#" className="hover:text-[#008060]">Region: International</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
