"use client";

import React from "react";
import Navbar from "@/components/layout/Navbar";
import { motion } from "framer-motion";
import { 
  Building2, 
  Microscope, 
  Bed, 
  ShieldAlert, 
  Stethoscope, 
  FlaskConical, 
  Monitor, 
  Truck,
  Check
} from "lucide-react";

const diagnosticTools = [
  { name: "Radiology", details: ["X-Ray", "Ultrasound", "2D Echo", "Doppler"], icon: Monitor },
  { name: "Pathology", details: ["Blood Lab", "Urine Lab", "Biochemistry"], icon: FlaskConical },
  { name: "Specialized Tests", details: ["EEG", "ECG", "EMG", "NCV"], icon: Microscope },
];

const rooms = [
  { name: "Deluxe Rooms", desc: "Private luxury for acute care and long-term recovery." },
  { name: "Semi-private Rooms", desc: "Comfortable shared spaces with high medical standards." },
  { name: "General Wards", desc: "Spacious and clean wards for comprehensive care." },
];

const FacilitiesPage = () => {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-32 pb-20 bg-primary text-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold font-heading mb-6">World-Class <span className="text-secondary">Infrastructure</span></h1>
            <p className="text-xl opacity-80 leading-relaxed">
              GeNex Hospitals & Rehab merges high-end medical units with advanced therapy zones to create a truly integrated healing ecosystem.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Integrated Ecosystem Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-bold font-heading text-text-main">Advanced Medical Units</h2>
              <p className="text-lg text-text-muted">
                Our facility is designed to provide 24/7 care with specialized units that ensure patient safety and effective treatment around the clock.
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <FeatureBox icon={ShieldAlert} title="24/7 Pharmacy" />
                <FeatureBox icon={Truck} title="ALS Ambulances" />
                <FeatureBox icon={Stethoscope} title="Fully Equipped ICU" />
                <FeatureBox icon={Building2} title="Neonatal ICU (NICU)" />
              </div>
            </div>
            <div className="relative">
              <div className="aspect-video bg-gray-100 rounded-[2rem] sm:rounded-[3rem] overflow-hidden shadow-2xl border-4 sm:border-8 border-white">
                <img src="/hero-bg.png" alt="Hospital Tech" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-secondary p-4 sm:p-8 rounded-2xl sm:rounded-3xl shadow-xl text-white">
                <p className="text-xl sm:text-3xl font-bold">24/7</p>
                <p className="text-xs sm:text-sm opacity-80 uppercase tracking-widest">Emergency Care</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Diagnostics Section */}
      <section className="py-24 bg-surface">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading text-text-main">Advanced Diagnostics</h2>
            <p className="text-text-muted mt-4">Precision testing for accurate diagnosis and recovery tracking</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {diagnosticTools.map((tool, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8">
                  <tool.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold font-heading text-text-main mb-6">{tool.name}</h3>
                <ul className="space-y-3">
                  {tool.details.map((detail, i) => (
                    <li key={i} className="flex items-center gap-2 text-text-muted">
                      <Check className="w-4 h-4 text-secondary" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Accommodations */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-12 items-end mb-16">
            <div className="md:w-1/2">
              <h2 className="text-4xl font-bold font-heading text-text-main">Patient Accommodations</h2>
              <p className="text-text-muted mt-4">Designed for both acute care and long-term rehabilitation stays.</p>
            </div>
            <div className="md:w-1/2 h-1 bg-gray-100 mb-4"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {rooms.map((room, idx) => (
              <div key={idx} className="group cursor-default">
                <div className="aspect-[4/5] bg-gray-50 rounded-[2rem] sm:rounded-[3rem] mb-6 overflow-hidden relative border border-gray-100">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Bed className="w-24 h-24 text-gray-200 group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/20 to-transparent">
                    <span className="bg-white/90 backdrop-blur text-primary text-xs font-bold px-4 py-2 rounded-full uppercase">Type {idx + 1}</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold font-heading text-text-main mb-2">{room.name}</h3>
                <p className="text-text-muted leading-relaxed">{room.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

const FeatureBox = ({ icon: Icon, title }: { icon: any, title: string }) => (
  <div className="flex items-center gap-4 p-4 rounded-2xl bg-white shadow-sm border border-gray-50 group hover:border-primary/20 transition-all">
    <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center group-hover:bg-primary transition-colors">
      <Icon className="w-6 h-6 text-primary group-hover:text-white" />
    </div>
    <span className="font-bold text-text-main text-sm">{title}</span>
  </div>
);

export default FacilitiesPage;
