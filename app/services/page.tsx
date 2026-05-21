"use client";

import React from "react";
import Navbar from "@/components/layout/Navbar";
import { motion } from "framer-motion";
import { 
  Heart, 
  Stethoscope, 
  Activity, 
  Brain, 
  Flame, 
  Syringe, 
  Bone, 
  UserRound, 
  Baby, 
  Wind,
  CheckCircle,
  Plus
} from "lucide-react";

const medicalServices = [
  "Cardiology", "Dermatology", "Infectious Diseases", 
  "Nephrology", "Rheumatology", "Pain Management", 
  "Diabetes & Endocrinology", "Psychiatry"
];

const rehabServices = [
  {
    title: "Orthopedic & Joint Health",
    items: ["Pre/Post-Surgical Rehab", "Joint Replacement Recovery", "Spine Rehabilitation", "Chronic Pain Management"],
    icon: Bone,
    color: "text-blue-600",
    bg: "bg-blue-50"
  },
  {
    title: "Neurophysiological Rehab",
    items: ["Stroke Recovery", "Spinal Cord Injury", "Balance & Gait Training", "Parkinson's/MS Care"],
    icon: Brain,
    color: "text-purple-600",
    bg: "bg-purple-50"
  },
  {
    title: "Pain Neuroscience",
    items: ["Myofascial Release", "Trigger Point Desensitization", "Nerve Decompression", "Manual Therapy"],
    icon: Activity,
    color: "text-orange-600",
    bg: "bg-orange-50"
  },
  {
    title: "Critical & Emergency Care",
    items: ["24/7 Casualty", "Medical & Surgical ICU", "Level III NICU", "Ventilator Support"],
    icon: Heart,
    color: "text-red-600",
    bg: "bg-red-50"
  }
];

const ServicesPage = () => {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Header */}
      <section className="pt-32 pb-16 bg-surface">
        <div className="container mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-3xl sm:text-5xl font-bold font-heading text-text-main mb-4"
          >
            Comprehensive <span className="text-primary italic">Healthcare</span>
          </motion.h1>
          <p className="text-xl text-text-muted max-w-2xl mx-auto">
            Explore our wide range of medical and rehabilitative services designed for holistic healing.
          </p>
        </div>
      </section>

      {/* Specialty Medical Services */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-1 shrink-0 bg-primary"></div>
            <h2 className="text-3xl font-bold font-heading text-text-main">Specialty Medical Services</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {medicalServices.map((service, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 1.05 }}
                className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-center gap-3 group transition-all hover:border-primary/20 hover:shadow-lg"
              >
                <div className="w-2 h-2 rounded-full bg-primary/40 group-hover:bg-primary shrink-0"></div>
                <span className="font-semibold text-text-main group-hover:text-primary leading-tight">{service}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Rehabilitation & Advanced Care */}
      <section className="py-20 bg-surface">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-12 justify-end">
            <h2 className="text-3xl font-bold font-heading text-text-main text-right">Advanced Rehabilitation</h2>
            <div className="w-12 h-1 shrink-0 bg-secondary"></div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {rehabServices.map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="bg-white p-10 rounded-[3rem] shadow-xl border border-white relative overflow-hidden group"
              >
                <div className={`absolute -right-8 -bottom-8 w-48 h-48 ${service.bg} rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                
                <div className="flex items-start gap-6 mb-8 relative z-10">
                  <div className={`w-16 h-16 ${service.bg} rounded-2xl flex items-center justify-center shrink-0`}>
                    <service.icon className={`w-8 h-8 ${service.color}`} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold font-heading text-text-main mb-2">{service.title}</h3>
                    <div className="h-1 w-12 bg-secondary/30 rounded-full"></div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 relative z-10">
                  {service.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-text-muted hover:text-text-main transition-colors">
                      <CheckCircle className={`w-4 h-4 ${service.color} opacity-60`} />
                      <span className="text-sm font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-primary rounded-[2rem] sm:rounded-[4rem] p-8 sm:p-12 md:p-20 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold font-heading text-white mb-6 relative z-10">Need a Specialized Consultation?</h2>
            <p className="text-white/80 text-base sm:text-xl mb-10 relative z-10">Our expert team is here to guide you through your recovery journey.</p>
            <button className="bg-white text-primary px-10 py-5 rounded-full font-bold text-lg shadow-xl hover:scale-105 transition-all relative z-10 flex items-center gap-2 mx-auto">
              <Plus className="w-5 h-5" />
              Book Appointment
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ServicesPage;
