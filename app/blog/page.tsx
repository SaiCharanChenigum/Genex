"use client";

import React, { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import emailjs from '@emailjs/browser';
import { motion } from "framer-motion";
import { Calendar, User, ArrowRight, Search, Tag, Loader2, CheckCircle2 } from "lucide-react";
import Image from "next/image";

const blogPosts = [
  {
    id: 1,
    title: "All you need to know about how to increase HDL cholesterol",
    summary: "High-density Lipoprotein, or HDL, has a high density of proteins and a low amount of fats. On the other hand, low-density cholesterol has more fat and less protein. Learn how to balance your levels for better heart health.",
    category: "Heart Health",
    author: "GeNex Medical Team",
    date: "May 5, 2024",
    image: "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Hyperlipidemia: Symptoms, Causes, Risk, Treatment",
    summary: "Hyperlipidemia describes abnormally high levels of fats in the blood, including cholesterol and triglycerides. Your liver produces cholesterol naturally, but lifestyle factors play a huge role. Explore modern treatment options.",
    category: "Diagnostics",
    author: "GeNex Medical Team",
    date: "April 28, 2024",
    image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "What is Obesity: Causes, Symptoms and Treatment",
    summary: "Obesity is a growing health concern affecting over 40% of the population. It's not just about weight; it's a complex medical condition that increases the risk of other diseases. Our integrated rehab approach can help.",
    category: "Wellness",
    author: "GeNex Medical Team",
    date: "April 15, 2024",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "How to Start a Healthy Lifestyle: 10 Top Tips",
    summary: "A balanced diet, regular workouts, and uninterrupted sleep cycles are crucial parameters for longevity. Small changes today lead to a healthier tomorrow. Read our expert-curated tips for a lifestyle reset.",
    category: "Lifestyle",
    author: "GeNex Medical Team",
    date: "April 2, 2024",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=800&auto=format&fit=crop",
  },
];

const BlogPage = () => {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subStatus, setSubStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: "" });

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(newsletterEmail)) {
      setSubStatus({ type: 'error', message: "Please enter a valid email address." });
      return;
    }

    setIsSubscribing(true);
    setSubStatus({ type: null, message: "" });

    try {
      await emailjs.send(
        "service_m5hkip8",
        "template_sanky3i",
        {
          subscriber_email: newsletterEmail,
          subscribe_date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }),
        },
        {
          publicKey: "yqs2rE1iBu1XBjXir"
        }
      );

      setSubStatus({ type: 'success', message: "Subscribed successfully! 🎉" });
      setNewsletterEmail("");
      // Auto-clear success message after 5s
      setTimeout(() => setSubStatus({ type: null, message: "" }), 5000);
    } catch (error: any) {
      console.error("Newsletter subscription failed:", error);
      setSubStatus({ type: 'error', message: "Subscription failed. Please try again." });
    } finally {
      setIsSubscribing(false);
    }
  };

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-1.5 bg-white/10 text-white rounded-full text-sm font-semibold mb-6 backdrop-blur-md">
              Health Insights & News
            </span>
            <h1 className="text-4xl md:text-6xl font-bold font-heading text-white mb-6">
              Our Journey of <span className="text-secondary">Wellness</span>
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              Stay updated with the latest medical advice, rehabilitation breakthroughs, and healthy living tips from the experts at GeNex Hospitals.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-24 bg-surface">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12">
            
            {/* Main Content */}
            <div className="lg:col-span-8">
              <div className="grid md:grid-cols-2 gap-8">
                {blogPosts.map((post, index) => (
                  <motion.article
                    key={post.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 group flex flex-col"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-4 py-1 bg-white/90 backdrop-blur-md text-primary text-xs font-bold rounded-full shadow-sm">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-8 flex flex-col flex-grow">
                      <div className="flex items-center gap-4 text-xs text-text-muted mb-4">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {post.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <User className="w-3.5 h-3.5" />
                          By {post.author}
                        </span>
                      </div>
                      
                      <h3 className="text-xl font-bold font-heading text-text-main mb-4 group-hover:text-primary transition-colors line-clamp-2 leading-tight">
                        {post.title}
                      </h3>
                      
                      <p className="text-text-muted text-sm leading-relaxed mb-6 line-clamp-3">
                        {post.summary}
                      </p>
                      
                      <div className="mt-auto">
                        <button className="flex items-center gap-2 text-primary font-bold text-sm group/btn">
                          Read Full Article 
                          <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-12">
              {/* Search */}
              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                <h4 className="text-lg font-bold font-heading mb-6">Search Articles</h4>
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Search topics..."
                    className="w-full pl-12 pr-4 py-3 bg-surface rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                </div>
              </div>

              {/* Categories */}
              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                <h4 className="text-lg font-bold font-heading mb-6">Categories</h4>
                <div className="space-y-3">
                  {["Heart Health", "Diagnostics", "Wellness", "Lifestyle", "Rehabilitation"].map((cat) => (
                    <button 
                      key={cat}
                      className="flex items-center justify-between w-full px-4 py-3 rounded-xl hover:bg-primary/5 text-text-main text-sm font-medium transition-all group"
                    >
                      <span className="group-hover:text-primary transition-colors">{cat}</span>
                      <Tag className="w-4 h-4 text-text-muted group-hover:text-primary transition-colors" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Newsletter */}
              <div className="bg-secondary p-8 rounded-3xl text-white relative overflow-hidden group">
                <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-32 h-32 bg-white/10 rounded-full blur-2xl transition-transform duration-700 group-hover:scale-150"></div>
                <h4 className="text-xl font-bold font-heading mb-4 relative z-10">Stay Informed</h4>
                <p className="text-white/80 text-sm mb-6 relative z-10">
                  Subscribe to our newsletter for exclusive health tips and hospital updates.
                </p>
                <form onSubmit={handleSubscribe} className="space-y-3 relative z-10">
                  <input 
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Your email address"
                    required
                    disabled={isSubscribing}
                    className="w-full px-4 py-3 bg-white/20 rounded-xl text-sm placeholder:text-white/50 focus:outline-none border border-white/20 disabled:opacity-50"
                  />
                  <button
                    type="submit"
                    disabled={isSubscribing}
                    className="w-full py-3 bg-white text-secondary font-bold rounded-xl text-sm hover:bg-gray-100 transition-all active:scale-95 shadow-lg disabled:opacity-70 disabled:active:scale-100 flex items-center justify-center gap-2"
                  >
                    {isSubscribing ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Subscribing...
                      </>
                    ) : subStatus.type === 'success' ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        Subscribed!
                      </>
                    ) : (
                      "Subscribe Now"
                    )}
                  </button>

                  {/* Status Message */}
                  {subStatus.type === 'error' && (
                    <p className="text-xs text-center font-medium text-red-200">
                      {subStatus.message}
                    </p>
                  )}
                </form>
              </div>
            </aside>

          </div>
        </div>
      </section>
    </main>
  );
};

export default BlogPage;
