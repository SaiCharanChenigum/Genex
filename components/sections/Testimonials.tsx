"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    "name": "Khushbu",
    "text": "Dr. Abhay She is very nice dr. Very polite, and we went for my 5 yrs old son she did treatment with very calm."
  },
  {
    "name": "Prasad",
    "text": "Good doctor, he listened to all problems of my kid, verified all reports, gave the prescription, explained tablets intake course, and suggested food recommendations."
  },
  {
    "name": "Arav",
    "text": "Painless treatment. Very good reception. Doctor is good and patiently explained the issue. Do's and don'ts well explained."
  },
  {
    "name": "Akshay",
    "text": "Dr. Abhay is the best physician and my go-to doctor for any illness. I've received great feedback from others whom I referred to him. Thank you for your selfless service, Dr. Abhay. 👍"
  },
  {
    "name": "Lalith",
    "text": "Doctors are very kind and supportive. I have consulted Dr. Abhay for my daughter, myself, and my wife. They listen carefully, give more time, and provide a clear understanding of the issue."
  },
  {
    "name": "Shiva",
    "text": "I had consulted Dr. Abhay for my friend. He is very professional, handled the kid with patience, and provided excellent care. Thank you!"
  },
  {
    "name": "Shantanu",
    "text": "I visited this clinic & consulted with Dr. Abhay for my wife. His diagnosis is good, gives the right consultation, and is highly recommended."
  },
  {
    "name": "Niranjana",
    "text": "Excellent treatment by Dr. Abhay. Amazed by his dental knowledge. Highly recommended for all dental issues."
  },
  {
    "name": "Srinivas",
    "text": "Very friendly doctors. Visited twice for my daughter's vaccination, and it was painless. Dr. Abhay is one of the best pediatricians."
  },
  {
    "name": "Anirban",
    "text": "Dr. Abhay is the best pediatrician in Hyderabad. He has treated my daughter since she was 10 days old. He listens with empathy and even helped us via WhatsApp calls during COVID. A rare and great doctor!"
  },
  {
    "name": "Sirisha",
    "text": "We met Dr. Abhay, a dermatologist at Kavi Clinic, for my 6-year-old son's sweat dermatitis and white patches on his skin. He treated him very well, and my kid’s skin is now smooth and clean."
  },
  {
    "name": "Sandeep",
    "text": "My kid had a continuous cold. We visited Dr. Abhay at Kavi Clinics Kondapur, and he identified the root cause rather than just prescribing medications. His availability and reachability are excellent!"
  },
  {
    "name": "Chandu",
    "text": "Excellent DENTAL service. Dr. Abhay Madam is very talented and has given us great treatment. Best in area. Would recommend for dental care."
  }
];

const TestimonialCard = ({ testimonial }: { testimonial: typeof testimonials[0] }) => (
  <div className="w-[300px] sm:w-[350px] shrink-0 bg-white p-6 sm:p-8 rounded-3xl shadow-lg border border-gray-100 flex flex-col justify-between hover:-translate-y-2 transition-transform duration-300 whitespace-normal">
    <div>
      <Quote className="w-10 h-10 text-primary/20 mb-4" />
      <p className="text-text-muted leading-relaxed mb-6 italic">
        "{testimonial.text}"
      </p>
    </div>
    <div className="flex items-center gap-4 border-t border-gray-50 pt-4">
      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-xl">
        {testimonial.name[0]}
      </div>
      <div>
        <h4 className="font-bold text-text-main">{testimonial.name}</h4>
        <div className="flex gap-1 mt-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star key={star} className="w-3 h-3 fill-secondary text-secondary" />
          ))}
        </div>
      </div>
    </div>
  </div>
);

const Testimonials = () => {
  return (
    <section className="py-24 bg-surface overflow-hidden relative" id="testimonials">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold font-heading text-text-main mb-4"
          >
            What Our <span className="text-primary italic">Patients Say</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-text-muted text-lg max-w-2xl mx-auto"
          >
            Real stories of healing and recovery from people who trusted GeNex Hospitals with their care.
          </motion.p>
        </div>

        {/* Marquee Container */}
        <div className="relative w-full flex overflow-x-hidden pb-8">
          <div className="flex gap-6 animate-marquee whitespace-nowrap px-4 marquee-pausable">
            {testimonials.map((testimonial, idx) => (
              <TestimonialCard key={`1-${idx}`} testimonial={testimonial} />
            ))}
            {testimonials.map((testimonial, idx) => (
              <TestimonialCard key={`2-${idx}`} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
