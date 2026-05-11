"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Brain, 
  Activity, 
  Baby, 
  Heart, 
  Wind, 
  Stethoscope, 
  Flame, 
  Accessibility, 
  Syringe, 
  UserPlus 
} from "lucide-react";

const services = [
  {
    title: "Neuro Rehabilitation",
    desc: "Comprehensive care for stroke recovery, TBI, and neurological disorders.",
    icon: Brain,
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "Orthopedic Rehab",
    desc: "Post-surgical recovery and specialized bone/joint rehabilitation.",
    icon: Activity,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Burn Care & Recovery",
    desc: "Specialized unit for advanced wound management and recovery.",
    icon: Flame,
    color: "bg-orange-100 text-orange-600",
  },
  {
    title: "Cardiac Rehabilitation",
    desc: "Phase-wise heart recovery programs with expert monitoring.",
    icon: Heart,
    color: "bg-red-100 text-red-600",
  },
  {
    title: "Pulmonary Rehab",
    desc: "Post-COVID recovery and respiratory therapy for chronic conditions.",
    icon: Wind,
    color: "bg-cyan-100 text-cyan-600",
  },
  {
    title: "Pediatric Rehabilitation",
    desc: "Developmental therapy and specialized care for children.",
    icon: Baby,
    color: "bg-pink-100 text-pink-600",
  },
  {
    title: "Geriatric Wellness",
    desc: "Senior wellness care focusing on mobility and independence.",
    icon: UserPlus,
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    title: "Dialysis Support",
    desc: "Integrated renal rehabilitation and dialysis assistance.",
    icon: Syringe,
    color: "bg-indigo-100 text-indigo-600",
  },
];

const Services = () => {
  return (
    <section className="py-24 bg-surface" id="services">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold font-heading text-text-main mb-6"
          >
            Specialized <span className="text-primary">Rehabilitation</span> Programs
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-text-muted"
          >
            Our multidisciplinary approach ensures that each patient receives the most advanced care tailored to their specific recovery needs.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-gray-100 group card-hover"
            >
              <div className={`w-14 h-14 rounded-2xl ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold font-heading text-text-main mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-text-muted text-sm leading-relaxed">
                {service.desc}
              </p>
              <button className="mt-6 flex items-center gap-2 text-sm font-bold text-primary group/btn">
                Learn More
                <Accessibility className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
