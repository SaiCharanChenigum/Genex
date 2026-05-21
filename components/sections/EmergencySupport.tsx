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
    <section className="py-12 sm:py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Mobile Layout - Stacked cards with full content */}
        <div className="flex flex-col gap-4 md:hidden">
          {cards.map((card) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`relative rounded-2xl border ${card.border} overflow-hidden p-6 ${card.activeBg}`}
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg shrink-0 bg-white/20">
                  <card.icon className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-heading mb-1 text-white">{card.title}</h3>
                  <p className="text-sm leading-relaxed text-white/80">
                    {card.desc}
                  </p>
                </div>
              </div>
              <div className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full blur-2xl opacity-20 bg-white"></div>
            </motion.div>
          ))}
        </div>

        {/* Desktop Layout - Expand/collapse animation (unchanged) */}
        <div className="hidden md:flex md:flex-row gap-6 h-[300px]">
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
                className={`relative rounded-[3rem] border ${card.border} cursor-pointer overflow-hidden flex items-center p-12 transition-colors duration-500 ${isActive ? card.activeBg : card.bg}`}
              >
                <motion.div 
                  layout
                  className="flex items-center w-full h-full px-16"
                >
                  <motion.div 
                    animate={{ flexGrow: isActive ? 0 : 1 }}
                    transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                    className="basis-0"
                  />

                  <motion.div layout className="flex items-center gap-8 shrink-0">
                    <motion.div 
                      layout
                      className={`w-24 h-24 rounded-3xl flex items-center justify-center shadow-xl shrink-0 transition-colors duration-500 ${isActive ? 'bg-white/20' : 'bg-white'}`}
                    >
                      <card.icon className={`w-12 h-12 ${isActive ? 'text-white' : card.iconColor}`} />
                    </motion.div>

                    <motion.div
                      animate={{ 
                        width: isActive ? "auto" : 0,
                        opacity: isActive ? 1 : 0,
                        marginRight: isActive ? 0 : -32
                      }}
                      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                      className="overflow-hidden flex flex-col justify-center"
                    >
                      <h3 className="text-4xl font-bold font-heading text-white mb-2 whitespace-nowrap">{card.title}</h3>
                      <p className="text-white/80 text-lg max-w-md leading-relaxed line-clamp-2">
                        {card.desc}
                      </p>
                    </motion.div>
                  </motion.div>

                  <motion.div layout className="flex-grow basis-0" />
                </motion.div>
                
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
