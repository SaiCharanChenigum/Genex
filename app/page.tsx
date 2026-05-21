"use client";

import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import EmergencySupport from "@/components/sections/EmergencySupport";
import Testimonials from "@/components/sections/Testimonials";
import { Phone, Mail, MapPin, CheckCircle2, Users, Award, ShieldCheck, Bed, Clock } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      
      {/* Stats Counter Section */}
      <section className="py-8 sm:py-12 bg-primary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 text-center">
            <StatItem count="10k+" label="Patients Recovered" />
            <StatItem count="50+" label="Expert Doctors" />
            <StatItem count="24/7" label="Critical Care" />
            <StatItem count="100%" label="Patient Satisfaction" />
          </div>
        </div>
      </section>

      <Services />

      <EmergencySupport />

      {/* About Section - Our Journey */}
      <section className="py-16 sm:py-24 bg-white overflow-hidden" id="about">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-10 sm:gap-16">
            <div className="lg:w-1/2 relative">
              <div className="absolute -top-10 -left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
              <div className="relative z-10">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-text-main mb-6">
                  Our Journey of <br />
                  <span className="text-primary font-black italic">Excellence</span>
                </h2>
                <p className="text-base sm:text-lg text-text-muted mb-6 leading-relaxed">
                  GeNex Hospitals & Rehab was established with a vision to redefine rehabilitation care by combining innovation, expertise, and compassion. Over the years, we have grown into a trusted center for advanced rehab solutions.
                </p>
                <p className="text-base sm:text-lg text-text-muted mb-8 leading-relaxed">
                  Located in a well-connected area, our facility is dedicated to delivering complete rehabilitation and medical care. Our center combines advanced technology with expert clinical teams to provide personalized treatment plans.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="text-secondary w-5 h-5" />
                    <span className="font-bold text-text-main">Holistic Healing</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="text-secondary w-5 h-5" />
                    <span className="font-bold text-text-main">Modern Infrastructure</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="text-secondary w-5 h-5" />
                    <span className="font-bold text-text-main text-sm sm:text-base">Expert Multidisciplinary Team</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="text-secondary w-5 h-5" />
                    <span className="font-bold text-text-main">Patient-Focused Care</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="rounded-3xl overflow-hidden shadow-lg h-64 bg-gray-100 border-4 border-white">
                  <img src="/hero-bg.png" alt="Facility 1" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-3xl overflow-hidden shadow-lg h-48 bg-primary/10 flex items-center justify-center p-8 text-center border-4 border-white">
                  <p className="text-primary font-bold text-xl">Trusted by thousands of families</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="rounded-3xl overflow-hidden shadow-lg h-48 bg-secondary/10 flex items-center justify-center p-8 text-center border-4 border-white">
                   <Users className="text-secondary w-10 h-10 mb-2 mx-auto" />
                   <p className="text-secondary font-bold text-xl leading-tight">Expert Team of Specialists</p>
                </div>
                <div className="rounded-3xl overflow-hidden shadow-lg h-64 bg-gray-100 border-4 border-white">
                  <img src="/rehab-tech.png" alt="Facility 2" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="py-16 sm:py-24 bg-surface" id="facilities">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-text-main mb-4">
              World-Class <span className="text-secondary">Facilities</span>
            </h2>
            <p className="text-text-muted text-lg">Designed for maximum comfort and faster recovery</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FacilityCard 
              name="Deluxe Rooms" 
              desc="Private luxury rooms with premium amenities for a comfortable stay."
              icon={Bed}
            />
            <FacilityCard 
              name="Shared Rooms" 
              desc="High-standard shared accommodation with privacy partitions."
              icon={Users}
            />
            <FacilityCard 
              name="ICU Support" 
              desc="Critical care units equipped with advanced life-support systems."
              icon={ShieldCheck}
            />
            <FacilityCard 
              name="Gait Training Labs" 
              desc="State-of-the-art mobility labs with robotic support technology."
              icon={Award}
            />
          </div>
        </div>
      </section>

      <Testimonials />

    </main>
  );
}

const StatItem = ({ count, label }: { count: string, label: string }) => (
  <div className="text-white p-2 sm:p-4">
    <div className="text-3xl sm:text-4xl md:text-5xl font-black font-heading mb-1">{count}</div>
    <div className="text-[10px] sm:text-xs md:text-sm uppercase tracking-[0.2em] font-bold opacity-80">{label}</div>
  </div>
);

const FacilityCard = ({ name, desc, icon: Icon }: { name: string, desc: string, icon: any }) => (
  <div className="bg-white p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all border border-gray-100 group card-hover text-center">
    <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-all duration-500">
      <Icon className="w-10 h-10 text-secondary" />
    </div>
    <h3 className="text-xl font-bold font-heading text-text-main mb-3">{name}</h3>
    <p className="text-text-muted text-sm leading-relaxed">{desc}</p>
  </div>
);
