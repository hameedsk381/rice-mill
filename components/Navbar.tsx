"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X, ChevronRight } from "lucide-react";

const navLinks = [
  { name: "Solutions", href: "/features" },
  { name: "Success Stories", href: "/testimonials" },
  { name: "About", href: "/about" },
  { name: "Pricing", href: "/#pricing" }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md border-b border-gray-100 py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#008060] rounded flex items-center justify-center text-white font-bold">R</div>
          <span className="text-xl font-bold text-[#002e25] tracking-tight">RiceOps</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-[#6d7175] hover:text-[#008060] transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <div className="h-4 w-px bg-gray-200 mx-2" />
          <Link href="/login" className="text-sm font-semibold text-[#202223] hover:text-[#008060]">
            Log in
          </Link>
          <Link href="/login" className="bg-[#008060] text-white px-5 py-2.5 rounded font-semibold text-sm hover:bg-[#004c3f] transition-all flex items-center gap-2">
            Admin Dashboard <ChevronRight size={14} />
          </Link>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-[#002e25]" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 p-6 flex flex-col gap-4 md:hidden shadow-xl"
        >
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href} className="text-lg font-bold text-[#002e25]" onClick={() => setIsOpen(false)}>
              {link.name}
            </Link>
          ))}
          <Link href="/login" className="bg-[#008060] text-white py-4 rounded text-center font-bold">
            Get Started
          </Link>
        </motion.div>
      )}
    </nav>
  );
}
