"use client";

import { motion } from "framer-motion";
import { CalendarCheck, WashingMachine, Truck, Star } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: <CalendarCheck className="w-8 h-8 text-primary" />,
      title: "Schedule Pickup",
      description: "Choose your services and preferred time via our easy booking platform."
    },
    {
      icon: <WashingMachine className="w-8 h-8 text-accent" />,
      title: "We Clean & Care",
      description: "Our experts sort, wash, dry, and fold your items with premium eco-friendly detergents."
    },
    {
      icon: <Truck className="w-8 h-8 text-indigo-500" />,
      title: "Doorstep Delivery",
      description: "Fresh, clean garments delivered right back to your door within 24-48 hours."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground w-fit mb-4 font-medium text-sm"
          >
            <Star className="w-4 h-4 fill-secondary-foreground" />
            <span>Process</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-extrabold tracking-tight mb-4"
          >
            How Ayermeda Works
          </motion.h2>
          <p className="text-lg text-foreground/70">
            A seamless, stress-free process designed to give you more time for what matters most.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-0.5 bg-gray-200 -translate-y-1/2 z-0" />
          
          <div className="grid md:grid-cols-3 gap-12 relative z-10">
            {steps.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-24 h-24 rounded-full bg-white border-4 border-gray-100 shadow-xl flex items-center justify-center mb-6 group-hover:border-primary transition-colors relative">
                  {step.icon}
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm shadow-md">
                    {idx + 1}
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                <p className="text-foreground/70">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
