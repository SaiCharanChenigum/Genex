"use client";

import React from "react";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-zinc-950 text-white py-16 border-t border-white/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 border-b border-white/10 pb-12 mb-12">
          {/* Brand & Mission */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Image 
                src="/GeNex_logo.png" 
                alt="GeNex Hospitals Logo" 
                width={200} 
                height={80} 
                className="h-14 w-auto object-contain brightness-0 invert" 
              />
              <div className="flex flex-col">
                <span className="text-3xl font-medium font-[family-name:var(--font-poppins)] text-white leading-none">GeNex</span>
                <span className="text-[10px] tracking-[0.05em] font-medium font-body text-zinc-400 -mt-0.5">Hospitals And Rehab</span>
              </div>
            </div>
            <p className="text-zinc-400 leading-relaxed mb-6 italic">
              "Integrated Rehabilitation Ecosystem"
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-colors cursor-pointer group">
                <Phone className="w-5 h-5 group-hover:scale-110" />
              </div>
              <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-colors cursor-pointer group">
                <Mail className="w-5 h-5 group-hover:scale-110" />
              </div>
            </div>
          </div>
          
          {/* Contact Details */}
          <div>
            <h4 className="text-xl font-bold font-heading mb-6 text-secondary underline decoration-primary underline-offset-8">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-zinc-300">
                <Phone className="w-5 h-5 text-secondary shrink-0" />
                <div className="flex flex-col gap-1">
                  <span className="font-medium">+91 91216 16901</span>
                  <span className="font-medium text-zinc-400 text-xs">+91 97 8108 8108</span>
                </div>
              </li>
              <li className="flex gap-3 text-zinc-300">
                <Mail className="w-5 h-5 text-secondary shrink-0" />
                <span className="font-medium">info@genexhospitalsandrehab.com</span>
              </li>
              <li className="flex gap-3 text-zinc-300">
                <MapPin className="w-5 h-5 text-secondary shrink-0" />
                <span className="font-medium">Rcpuram Bus depot road Patancheru Hyderabad - 502032</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold font-heading mb-6 text-secondary">Quick Links</h4>
            <ul className="space-y-3 text-zinc-400">
              <li><a href="#about" className="hover:text-primary transition-colors flex items-center gap-2 group"><div className="w-1.5 h-1.5 bg-zinc-700 rounded-full group-hover:bg-primary"></div> Our Journey</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors flex items-center gap-2 group"><div className="w-1.5 h-1.5 bg-zinc-700 rounded-full group-hover:bg-primary"></div> Specialties</a></li>
              <li><a href="/facilities" className="hover:text-primary transition-colors flex items-center gap-2 group"><div className="w-1.5 h-1.5 bg-zinc-700 rounded-full group-hover:bg-primary"></div> Facilities</a></li>
              <li><a href="/blog" className="hover:text-primary transition-colors flex items-center gap-2 group"><div className="w-1.5 h-1.5 bg-zinc-700 rounded-full group-hover:bg-primary"></div> Blog & News</a></li>
              <li><a href="#" className="hover:text-primary transition-colors flex items-center gap-2 group"><div className="w-1.5 h-1.5 bg-zinc-700 rounded-full group-hover:bg-primary"></div> Appointment</a></li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-500 text-sm">
          <p>© {new Date().getFullYear()} GeNex Hospitals And Rehab. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
