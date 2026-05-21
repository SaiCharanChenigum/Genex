"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Star, Clock, ShieldCheck, MapPin, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

const Hero = () => {
  const router = useRouter();
  const [isFacilitiesLoading, setIsFacilitiesLoading] = useState(false);

  const handleFacilitiesClick = () => {
    setIsFacilitiesLoading(true);
    router.push('/facilities');
  };

  return (
    <section className="relative min-h-[75vh] sm:min-h-screen flex items-center pt-20 pb-10 sm:pb-16 overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-v2.png" 
          alt="Modern Rehabilitation Center"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 sm:via-white/80 to-white/60 sm:to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >

            <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold font-heading text-text-main leading-tight mb-6">
              Redefining <span className="gradient-text">Recovery</span> Through Innovation
            </h1>

            <p className="text-base sm:text-lg text-text-muted mb-8 leading-relaxed max-w-lg">
              GeNex Hospitals & Rehab combines advanced technology with expert clinical teams to provide personalized treatment plans for every patient.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#services" className="bg-primary text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg shadow-xl hover:-translate-y-1 transition-all flex items-center gap-2 group">
                Explore Programs
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <button 
                onClick={handleFacilitiesClick}
                disabled={isFacilitiesLoading}
                className="bg-white text-text-main border-2 border-gray-100 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:-translate-y-1 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isFacilitiesLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Loading...
                  </>
                ) : (
                  "Our Facilities"
                )}
              </button>
            </div>

          </motion.div>

          {/* Right Content - Offer Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="hidden lg:block will-change-transform"
          >
            <div className="relative">
              {/* Floating Decorative Elements */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-secondary/20 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl"></div>

              <div className="glass p-8 rounded-3xl shadow-2xl relative overflow-hidden border border-white/50">
                <div className="absolute top-0 right-0 p-4">
                  <span className="bg-secondary text-white text-[10px] font-black px-3 py-1 rounded-full uppercase">Exclusive</span>
                </div>

                <h3 className="text-2xl font-bold font-heading text-text-main mb-6">Special Offers</h3>

                <div className="space-y-4">
                  <OfferItem
                    title="50% Discount"
                    desc="Speech & Swallow Therapy Programs"
                    color="primary"
                  />
                  <OfferItem
                    title="Complimentary"
                    desc="Physiotherapy Consultation"
                    color="secondary"
                  />
                  <OfferItem
                    title="Free"
                    desc="Ambulance Facility (Quick & Reliable)"
                    color="primary"
                  />
                </div>

                <div className="mt-8 p-4 bg-primary/5 rounded-2xl border border-primary/10 flex items-center justify-center gap-2">
                  <MapPin className="w-4 h-4 text-primary shrink-0" />
                  <p className="text-sm font-bold text-primary">
                    Rcpuram Bus Depot Road
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const OfferItem = ({ title, desc, color }: { title: string, desc: string, color: 'primary' | 'secondary' }) => (
  <div className="flex items-start gap-4 group">
    <div className={`w-2 h-12 rounded-full ${color === 'primary' ? 'bg-primary' : 'bg-secondary'}`}></div>
    <div>
      <h4 className={`text-lg font-bold leading-none mb-1 ${color === 'primary' ? 'text-primary' : 'text-secondary'}`}>
        {title}
      </h4>
      <p className="text-sm text-text-muted group-hover:text-text-main transition-colors">{desc}</p>
    </div>
  </div>
);

export default Hero;
