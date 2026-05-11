"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Clock } from "lucide-react";

const EmergencySupport = () => {
  const [activeCard, setActiveCard] = useState<number>(0);

  const cards = [
    {
      id: 0,
      title: "24/7 Support",
      desc: "Expert medical care and dedicated support teams available round the clock for every patient.",
      icon: ShieldCheck,
      color: "primary",
      bg: "bg-primary/5",
      border: "border-primary/10",
      activeBg: "bg-primary",
      iconColor: "text-primary"
    },
    {
      id: 1,
      title: "Quick Response",
      desc: "Free Ambulance facility for immediate emergency assistance and reliable patient transport.",
      icon: Clock,
      color: "secondary",
      bg: "bg-secondary/5",
      border: "border-secondary/10",
      activeBg: "bg-secondary",
      iconColor: "text-secondary"
    }
  ];

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-6 h-[400px] md:h-[300px]">
          {cards.map((card) => {
            const isActive = activeCard === card.id;
            return (
              <motion.div
                key={card.id}
                onMouseEnter={() => setActiveCard(card.id)}
                animate={{ 
                  flex: isActive ? 3 : 1,
                }}
                transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                className={`relative rounded-[3rem] border ${card.border} cursor-pointer overflow-hidden flex items-center p-8 md:p-12 transition-colors duration-500 ${isActive ? card.activeBg : card.bg}`}
              >
                <motion.div 
                  layout
                  className="flex items-center w-full h-full px-12 md:px-16"
                >
                  {/* Left Spacer - animates between 1 and 0 */}
                  <motion.div 
                    animate={{ flexGrow: isActive ? 0 : 1 }}
                    transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                    className="basis-0"
                  />

                  <motion.div layout className="flex items-center gap-8 shrink-0">
                    {/* Icon Box */}
                    <motion.div 
                      layout
                      className={`w-20 h-20 md:w-24 md:h-24 rounded-3xl flex items-center justify-center shadow-xl shrink-0 transition-colors duration-500 ${isActive ? 'bg-white/20' : 'bg-white'}`}
                    >
                      <card.icon className={`w-10 h-10 md:w-12 md:h-12 ${isActive ? 'text-white' : card.iconColor}`} />
                    </motion.div>

                    {/* Content - Animate width and opacity directly */}
                    <motion.div
                      animate={{ 
                        width: isActive ? "auto" : 0,
                        opacity: isActive ? 1 : 0,
                        marginRight: isActive ? 0 : -32 // Counteract the gap when hidden
                      }}
                      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                      className="overflow-hidden flex flex-col justify-center"
                    >
                      <h3 className="text-2xl md:text-4xl font-bold font-heading text-white mb-2 whitespace-nowrap">{card.title}</h3>
                      <p className="text-white/80 text-sm md:text-lg max-w-md leading-relaxed line-clamp-2">
                        {card.desc}
                      </p>
                    </motion.div>
                  </motion.div>

                  {/* Right Spacer - always grows to balance or allow expansion */}
                  <motion.div layout className="flex-grow basis-0" />
                </motion.div>
                
                {/* Decorative background element */}
                <div className={`absolute -right-10 -bottom-10 w-40 h-40 rounded-full blur-3xl opacity-20 ${isActive ? 'bg-white' : 'bg-transparent'}`}></div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default EmergencySupport;
