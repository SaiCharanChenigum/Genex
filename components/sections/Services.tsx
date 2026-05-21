"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
  UserPlus,
  X,
  CheckCircle2,
  ArrowRight
} from "lucide-react";

const services = [
  {
    title: "Neuro Rehabilitation",
    desc: "Comprehensive care for stroke recovery, TBI, and neurological disorders.",
    icon: Brain,
    color: "bg-purple-100 text-purple-600",
    accentColor: "bg-purple-600",
    details: {
      overview: "Our Neuro Rehabilitation program provides comprehensive, evidence-based care for patients recovering from stroke, traumatic brain injury, spinal cord injuries, and other neurological conditions.",
      features: [
        "Stroke recovery & post-stroke rehabilitation",
        "Traumatic Brain Injury (TBI) management",
        "Spinal cord injury rehabilitation",
        "Cognitive & speech therapy integration"
      ]
    }
  },
  {
    title: "Orthopedic Rehab",
    desc: "Post-surgical recovery and specialized bone/joint rehabilitation.",
    icon: Activity,
    color: "bg-blue-100 text-blue-600",
    accentColor: "bg-blue-600",
    details: {
      overview: "Our Orthopedic Rehabilitation program focuses on restoring mobility, strength, and function after surgeries, fractures, and musculoskeletal injuries through targeted therapy.",
      features: [
        "Post-surgical joint replacement rehab",
        "Fracture recovery & bone healing support",
        "Sports injury rehabilitation",
        "Pain management protocols"
      ]
    }
  },
  {
    title: "Burn Care & Recovery",
    desc: "Specialized unit for advanced wound management and recovery.",
    icon: Flame,
    color: "bg-orange-100 text-orange-600",
    accentColor: "bg-orange-600",
    details: {
      overview: "Our Burn Care & Recovery unit provides specialized wound management, scar rehabilitation, and psychological support for burn survivors through an integrated healing approach.",
      features: [
        "Advanced wound care & dressing protocols",
        "Scar management & contracture prevention",
        "Physical therapy for range of motion",
        "Psychological counseling & support"
      ]
    }
  },
  {
    title: "Cardiac Rehabilitation",
    desc: "Phase-wise heart recovery programs with expert monitoring.",
    icon: Heart,
    color: "bg-red-100 text-red-600",
    accentColor: "bg-red-600",
    details: {
      overview: "Our Cardiac Rehabilitation program offers a structured, phase-wise approach to heart recovery, combining supervised exercise, lifestyle education, and continuous monitoring.",
      features: [
        "Post-heart attack recovery programs",
        "Post-bypass surgery rehabilitation",
        "Supervised exercise & fitness training",
        "Continuous cardiac monitoring"
      ]
    }
  },
  {
    title: "Pulmonary Rehab",
    desc: "Post-COVID recovery and respiratory therapy for chronic conditions.",
    icon: Wind,
    color: "bg-cyan-100 text-cyan-600",
    accentColor: "bg-cyan-600",
    details: {
      overview: "Our Pulmonary Rehabilitation program helps patients with chronic respiratory conditions and post-COVID recovery regain lung function and improve quality of life.",
      features: [
        "Post-COVID lung recovery programs",
        "COPD & asthma management",
        "Breathing exercises & techniques",
        "Respiratory muscle strengthening"
      ]
    }
  },
  {
    title: "Pediatric Rehabilitation",
    desc: "Developmental therapy and specialized care for children.",
    icon: Baby,
    color: "bg-pink-100 text-pink-600",
    accentColor: "bg-pink-600",
    details: {
      overview: "Our Pediatric Rehabilitation program provides age-appropriate, play-based therapeutic interventions for children with developmental delays, neurological conditions, and physical disabilities.",
      features: [
        "Developmental delay assessment & therapy",
        "Cerebral palsy management",
        "Speech & language development",
        "Fine & gross motor skill building"
      ]
    }
  },
  {
    title: "Geriatric Wellness",
    desc: "Senior wellness care focusing on mobility and independence.",
    icon: UserPlus,
    color: "bg-emerald-100 text-emerald-600",
    accentColor: "bg-emerald-600",
    details: {
      overview: "Our Geriatric Wellness program is designed to help seniors maintain independence, improve mobility, and enhance overall quality of life through personalized care plans.",
      features: [
        "Fall prevention & balance training",
        "Arthritis & joint care management",
        "Mobility improvement programs",
        "Cognitive wellness activities"
      ]
    }
  },
  {
    title: "Dialysis Support",
    desc: "Integrated renal rehabilitation and dialysis assistance.",
    icon: Syringe,
    color: "bg-indigo-100 text-indigo-600",
    accentColor: "bg-indigo-600",
    details: {
      overview: "Our Dialysis Support program offers integrated renal rehabilitation alongside dialysis treatment, helping patients maintain physical function and quality of life.",
      features: [
        "In-center dialysis rehabilitation",
        "Pre & post-dialysis exercise programs",
        "Nutritional counseling for renal patients",
        "Fatigue management strategies"
      ]
    }
  },
];

const Services = () => {
  const [selectedService, setSelectedService] = useState<number | null>(null);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedService !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [selectedService]);

  return (
    <section className="py-16 sm:py-24 bg-surface" id="services">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-text-main mb-6"
          >
            Specialized <span className="text-primary">Rehabilitation</span> Programs
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-base sm:text-lg text-text-muted"
          >
            Our multidisciplinary approach ensures that each patient receives the most advanced care tailored to their specific recovery needs.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedService(index)}
              className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-gray-100 group card-hover cursor-pointer"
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
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal Popup */}
      <AnimatePresence>
        {selectedService !== null && (
          <>
            {/* Backdrop - Blurred & Dimmed */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setSelectedService(null)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 40 }}
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 pointer-events-none"
            >
              <div 
                className="bg-white rounded-2xl sm:rounded-[2.5rem] shadow-2xl w-full max-w-lg sm:max-w-3xl max-h-[85vh] overflow-y-auto pointer-events-auto relative"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header with accent color */}
                <div className={`${services[selectedService].accentColor} p-6 sm:p-8 rounded-t-2xl sm:rounded-t-[2.5rem] relative overflow-hidden`}>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
                  
                  {/* Close Button */}
                  <button 
                    onClick={(e) => { e.stopPropagation(); setSelectedService(null); }}
                    className="absolute top-3 right-3 sm:top-4 sm:right-4 w-10 h-10 sm:w-12 sm:h-12 bg-white/20 hover:bg-white/40 active:bg-white/50 rounded-full flex items-center justify-center transition-colors z-20 cursor-pointer"
                    aria-label="Close"
                  >
                    <X className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </button>

                  <div className="flex items-center gap-4 relative z-10">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                      {React.createElement(services[selectedService].icon, { className: "w-7 h-7 sm:w-8 sm:h-8 text-white" })}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold font-heading text-white">
                      {services[selectedService].title}
                    </h3>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 sm:p-8">
                  <p className="text-text-muted leading-relaxed mb-6 text-sm sm:text-base">
                    {services[selectedService].details.overview}
                  </p>

                  <h4 className="text-sm font-bold text-text-main uppercase tracking-widest mb-4">Key Features</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {services[selectedService].details.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                        <span className="text-text-muted text-sm leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Services;
