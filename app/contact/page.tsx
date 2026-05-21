"use client";

import React, { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import emailjs from '@emailjs/browser';
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageSquare,
  ChevronRight,
  Loader2
} from "lucide-react";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    from_name: "",
    phone: "",
    from_email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate Indian phone number (10 digits starting with 6, 7, 8, or 9)
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(formData.phone)) {
      setStatus({ type: 'error', message: "Please enter a valid 10-digit Indian phone number starting with 6, 7, 8, or 9." });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: null, message: "" });

    try {
      await emailjs.send(
        "service_tz6ad1o",
        "template_g4sj13d",
        {
          from_name: formData.from_name,
          from_email: formData.from_email,
          phone: formData.phone,
          message: formData.message,
        },
        {
          publicKey: "EX52IjMeap2olhZ8U"
        }
      );

      setStatus({ type: 'success', message: "Message sent successfully! We'll get back to you soon." });
      setFormData({ from_name: "", phone: "", from_email: "", message: "" });
    } catch (error: any) {
      console.error("Email sending failed:", error);
      const errorMessage = error?.text || error?.message || "Failed to send message. Please try again.";
      setStatus({ type: 'error', message: `Error: ${errorMessage}` });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-16 bg-surface">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl sm:text-5xl font-bold font-heading text-text-main mb-4"
          >
            Get In <span className="text-primary italic">Touch</span>
          </motion.h1>
          <p className="text-lg text-text-muted max-w-2xl mx-auto px-2">
            Have questions or need to book an appointment? We're here to help you 24/7.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-5 gap-8 xl:gap-12">

            {/* Contact Info Cards */}
            <div className="lg:col-span-2 space-y-6">
              <ContactInfoCard
                icon={Phone}
                title="Call Us"
                detail="+91 91216 16901"
                subDetail="+91 97810 88108"
              />
              <ContactInfoCard
                icon={Mail}
                title="Email Us"
                detail="info@genexhospitalsandrehab.com"
                subDetail="Support 24/7"
              />
              <ContactInfoCard
                icon={MapPin}
                title="Location"
                detail="Sai Nagar Colony, Hyderabad"
                subDetail="Opp R.C. Puram Bus Depot"
              />
              <ContactInfoCard
                icon={Clock}
                title="Timings"
                detail="Mon-Sat: 8 AM - 9:30 PM"
                subDetail="Sun: 8 AM - 9 PM"
              />
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="bg-white p-6 sm:p-10 md:p-16 rounded-[2rem] sm:rounded-[4rem] shadow-2xl border border-gray-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full"></div>

                <h2 className="text-3xl font-bold font-heading text-text-main mb-8">Send us a Message</h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <InputField label="Full Name" name="from_name" value={formData.from_name} onChange={handleChange} placeholder="Enter your full name" type="text" required />
                    <InputField label="Phone Number" name="phone" value={formData.phone} onChange={handleChange} placeholder="Enter your phone number" type="tel" maxLength={10} required />
                  </div>
                  <InputField label="Email Address" name="from_email" value={formData.from_email} onChange={handleChange} placeholder="Enter you email (optional)" type="email" />
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-text-main ml-1 uppercase tracking-wider">How can we help?</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="w-full p-5 bg-surface border border-gray-100 rounded-3xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all min-h-[150px]"
                      placeholder="Tell us about your requirements..."
                    ></textarea>
                  </div>

                  {status.type && (
                    <div className={`p-4 rounded-xl text-sm font-semibold ${status.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                      {status.message}
                    </div>
                  )}

                  <button
                    disabled={isSubmitting}
                    className="w-full py-5 bg-primary text-white rounded-full font-bold text-lg shadow-xl hover:bg-opacity-90 hover:shadow-primary/30 transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Integration Placeholder */}
      <section className="h-[500px] bg-gray-100 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center bg-primary/5">
          <div className="text-center">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl animate-bounce">
              <MapPin className="w-10 h-10 text-primary" />
            </div>
            <h3 className="text-2xl font-bold font-heading text-text-main">Find us on Google Maps</h3>
            <p className="text-text-muted mt-2">Plot no-2, Sai Nagar Colony, Opp R.C. Puram Bus Depot, Hyderabad</p>
            <button className="mt-8 px-8 py-3 bg-white text-primary rounded-full font-bold shadow-md hover:bg-primary hover:text-white transition-all flex items-center gap-2 mx-auto">
              Get Directions
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

const ContactInfoCard = ({ icon: Icon, title, detail, subDetail }: { icon: any, title: string, detail: string, subDetail: string }) => (
  <div className="bg-white p-5 sm:p-8 rounded-[1.5rem] sm:rounded-[2.5rem] shadow-sm border border-gray-50 flex items-center gap-4 sm:gap-6 group hover:shadow-xl transition-all">
    <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
      <Icon className="w-6 h-6 text-primary group-hover:text-white" />
    </div>
    <div className="min-w-0 flex-1">
      <h4 className="text-xs font-bold text-primary uppercase tracking-widest mb-1">{title}</h4>
      <p className="text-[13px] sm:text-[15px] xl:text-lg font-bold text-text-main leading-tight truncate" title={detail}>{detail}</p>
      <p className="text-sm text-text-muted mt-1">{subDetail}</p>
    </div>
  </div>
);

const InputField = ({ label, placeholder, type, name, value, onChange, required, maxLength }: { label: string, placeholder: string, type: string, name: string, value: string, onChange: any, required?: boolean, maxLength?: number }) => (
  <div className="space-y-2">
    <label className="text-sm font-bold text-text-main ml-1 uppercase tracking-wider">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      required={required}
      maxLength={maxLength}
      placeholder={placeholder}
      className="w-full p-5 bg-surface border border-gray-100 rounded-3xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
    />
  </div>
);

export default ContactPage;
