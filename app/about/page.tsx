"use client";

import React from "react";
import Navbar from "@/components/layout/Navbar";
import { motion } from "framer-motion";
import { Target, Eye, ShieldCheck, HeartPulse, UserCircle } from "lucide-react";

const doctors = [
  {
    name: "Dr. S. Madhusudhana Rao",
    spec: "MD, DNB (Internal Medicine)",
    role: "Senior Physician & Diabetologist",
  },
  {
    name: "Dr. M. Sravanthi",
    spec: "MBBS, MD (Obstetrics & Gynaecology)",
    role: "Gynecologist & Laparoscopic Surgeon",
  },
];

const AboutPage = () => {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-primary/5 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform origin-top-right"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold font-heading text-text-main mb-6">
              Our Journey of <span className="text-primary italic">Compassion</span>
            </h1>
            <p className="text-xl text-text-muted leading-relaxed">
              GeNex Hospitals & Rehab was established with a vision to provide comprehensive and compassionate healthcare, focusing on an integrated approach that combines specialty medical care with advanced rehabilitation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div 
              whileHover={{ y: -10 }}
              className="p-8 sm:p-12 rounded-[2rem] sm:rounded-[3rem] bg-white border border-gray-100 shadow-xl relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                <Target className="w-24 h-24 text-primary" />
              </div>
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8">
                <Target className="text-primary w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold font-heading text-text-main mb-6">Our Mission</h2>
              <p className="text-lg text-text-muted leading-relaxed">
                To provide the highest quality of healthcare through integrated rehabilitation and specialty medical services, ensuring every patient receives personalized and effective treatment.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -10 }}
              className="p-8 sm:p-12 rounded-[2rem] sm:rounded-[3rem] bg-white border border-gray-100 shadow-xl relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                <Eye className="w-24 h-24 text-secondary" />
              </div>
              <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-8">
                <Eye className="text-secondary w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold font-heading text-text-main mb-6">Our Vision</h2>
              <p className="text-lg text-text-muted leading-relaxed">
                To be the leading hospital in providing comprehensive, state-of-the-art medical and rehabilitative care that empowers patients to lead healthier lives.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-surface">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading text-text-main mb-4">Core Values</h2>
            <div className="w-24 h-1 bg-secondary mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <ValueCard icon={HeartPulse} title="Patient-Centricity" />
            <ValueCard icon={ShieldCheck} title="Integrity" />
            <ValueCard icon={Award} title="Excellence" />
            <ValueCard icon={Activity} title="Innovation" />
          </div>
        </div>
      </section>

      {/* Medical Team */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading text-text-main mb-4">Expert Medical Team</h2>
            <p className="text-text-muted">Led by experienced specialists in multiple disciplines</p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {doctors.map((doc, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: idx === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="bg-white p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] shadow-lg border border-gray-50 flex flex-col sm:flex-row items-center gap-4 sm:gap-6"
              >
                <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <UserCircle className="w-16 h-16 text-primary/40" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-heading text-text-main">{doc.name}</h3>
                  <p className="text-primary font-semibold text-sm mb-1">{doc.spec}</p>
                  <p className="text-text-muted text-sm">{doc.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

const ValueCard = ({ icon: Icon, title }: { icon: any, title: string }) => (
  <div className="bg-white p-8 rounded-3xl text-center shadow-sm hover:shadow-md transition-all border border-gray-50">
    <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center mx-auto mb-4">
      <Icon className="w-6 h-6 text-primary" />
    </div>
    <h3 className="font-bold text-text-main">{title}</h3>
  </div>
);

import { Award, Activity } from "lucide-react";

export default AboutPage;
