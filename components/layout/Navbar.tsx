"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu, X, Phone, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [loadingLink, setLoadingLink] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    // Clear loading state when path changes (navigation completes)
    setLoadingLink(null);
  }, [pathname]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (pathname === href) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setLoadingLink(href);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Facilities", href: "/facilities" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 glass py-1 ${
        scrolled ? "shadow-lg" : "border-b border-gray-200/50 shadow-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3">
            <Image 
              src="/GeNex_logo.png" 
              alt="GeNex Hospitals Logo" 
              width={260} 
              height={100} 
              className="h-10 sm:h-16 w-auto object-contain"
              priority
            />
            <div className="flex flex-col">
              <span className="text-xl sm:text-3xl font-medium font-[family-name:var(--font-poppins)] leading-none tracking-tight text-primary">
                GeNex
              </span>
              <span className="text-[9px] sm:text-[11px] tracking-[0.05em] font-medium font-body text-black -mt-0.5">
                Hospitals And Rehab
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-medium text-text-main hover:text-primary transition-colors relative group flex items-center gap-1.5"
              >
                {link.name}
                {loadingLink === link.href && <Loader2 className="w-3.5 h-3.5 animate-spin text-primary" />}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
            <Link
              href="tel:+919121616901"
              className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-opacity-90 transition-all shadow-md hover:shadow-lg active:scale-95"
            >
              <Phone className="w-4 h-4" />
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-text-main hover:text-primary transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="md:hidden absolute top-full left-0 w-full h-screen bg-black/60 backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-gray-100"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    setIsOpen(false);
                    handleNavClick(e, link.href);
                  }}
                  className="flex items-center justify-between px-3 py-4 text-base font-medium text-text-main hover:text-primary hover:bg-gray-50 rounded-xl transition-all"
                >
                  {link.name}
                  {loadingLink === link.href && <Loader2 className="w-4 h-4 animate-spin text-primary" />}
                </Link>
              ))}
              <div className="pt-4">
                <Link
                  href="tel:+919121616901"
                  className="flex items-center justify-center gap-2 bg-primary text-white px-6 py-4 rounded-xl font-bold shadow-md"
                >
                  <Phone className="w-5 h-5" />
                  Call Now
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
