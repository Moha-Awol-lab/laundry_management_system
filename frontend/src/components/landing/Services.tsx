"use client";

import { motion } from "framer-motion";
import { Shirt, Sparkles, Wind, Scissors, Beaker, Truck } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Shirt className="w-8 h-8 text-primary" />,
      title: "Wash & Fold",
      description: "Everyday clothes washed, expertly dried, and neatly folded for your convenience.",
      delay: 0.1,
    },
    {
      icon: <Wind className="w-8 h-8 text-accent" />,
      title: "Dry Cleaning",
      description: "Premium care for delicate fabrics, suits, and dresses to keep them pristine.",
      delay: 0.2,
    },
    {
      icon: <Sparkles className="w-8 h-8 text-indigo-500" />,
      title: "Ironing & Pressing",
      description: "Professional pressing services for crisp, wrinkle-free garments ready to wear.",
      delay: 0.3,
    },
    {
      icon: <Beaker className="w-8 h-8 text-purple-500" />,
      title: "Stain Removal",
      description: "Advanced spot treatment techniques to lift the toughest and most stubborn stains.",
      delay: 0.4,
    },
    {
      icon: <Scissors className="w-8 h-8 text-emerald-500" />,
      title: "Repairs & Alterations",
      description: "Minor fixes, hemming, and basic alterations to make your clothes fit perfectly.",
      delay: 0.5,
    },
    {
      icon: <Truck className="w-8 h-8 text-orange-500" />,
      title: "Special Care Items",
      description: "Dedicated handling for blankets, carpets, curtains, and bulky household items.",
      delay: 0.6,
    },
  ];

  return (
    <section id="services" className="py-24 bg-secondary/30 relative">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-extrabold tracking-tight text-foreground mb-4"
          >
            Our Core Services
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-foreground/70"
          >
            From everyday wear to special garments, we provide a complete system built around cleaning, caring for, and delivering your clothes efficiently.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: service.delay, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-3xl p-8 border border-slate-100 shadow-lg hover:shadow-xl transition-all group"
            >
              <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-foreground/70 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
