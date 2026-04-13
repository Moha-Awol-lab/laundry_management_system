"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import Image from "next/image";

const InteractiveMap = dynamic(() => import("@/components/ui/InteractiveMap"), { 
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-slate-100 animate-pulse flex items-center justify-center rounded-[40px]">
      <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Loading Live Map...</p>
    </div>
  )
});

export default function Hero() {
  return (
    <section className="min-h-screen p-4 md:p-6 lg:p-8 bg-background flex flex-col pt-24">
      {/* Outer rounded container holding split screen */}
      <div className="flex-1 w-full flex flex-col lg:flex-row gap-4">
        
        {/* Left Panel: Blue styling with shirt */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 relative rounded-[40px] overflow-hidden bg-gradient-to-br from-[#dce5ed] to-[#b8c9d8] p-10 lg:p-16 flex flex-col justify-between min-h-[600px]"
        >
          {/* Tagline */}
          <div className="max-w-xs z-10">
            <p className="text-xl lg:text-2xl font-medium text-slate-700 leading-snug">
              Effortless to keep your wardrobe flawless.
            </p>
          </div>

          {/* Floating Shirt Image */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none mt-12">
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-[120%] h-[120%] lg:w-[90%] lg:h-[90%]"
            >
              <Image 
                src="/shirt.png" 
                alt="Floating White Dress Shirt" 
                fill 
                className="object-contain"
                priority
              />
            </motion.div>
          </div>

          {/* Big Title Overlay */}
          <div className="relative z-10 mt-auto">
            <h1 className="text-5xl lg:text-7xl xl:text-[80px] font-heading font-extrabold leading-[0.9] tracking-tight text-slate-800">
              Innovating <span className="font-normal text-slate-600">the<br/>Way You Care<br/>for Clothes</span>
            </h1>
            
            {/* Social Proof overlapping text */}
            <div className="absolute bottom-4 right-4 lg:bottom-12 lg:right-12 flex flex-col items-center gap-1 bg-white/30 backdrop-blur-md p-2 rounded-full border border-white/40 shadow-sm">
              <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center font-bold text-sm z-20">
                5k+
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Panel: Map Style */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 relative rounded-[40px] overflow-hidden bg-[#f4ebe1] min-h-[600px]"
        >
          {/* Live Interactive Map */}
          <div className="absolute inset-0">
             <InteractiveMap />
          </div>
          
          {/* Mock UI elements overlaying the actual map for consistent aesthetic */}
          <div className="absolute inset-0 z-10 pointer-events-none">
            {/* Delivery Status Mockup Card */}
            <motion.div 
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 2 }}
               className="absolute top-8 right-8 w-64 p-5 bg-white shadow-2xl rounded-3xl border border-slate-100 pointer-events-auto"
            >
              <div className="flex items-center gap-4 mb-4">
                 <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-white font-bold text-xs">BT</div>
                 <div>
                   <p className="text-sm font-extrabold text-slate-900 leading-none">Bakr Transport</p>
                   <p className="text-[10px] text-slate-400 mt-1 font-bold uppercase tracking-widest">Courier Partner</p>
                 </div>
              </div>
              <div className="space-y-3">
                 <div className="h-1 bg-slate-100 w-full rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "65%" }}
                      transition={{ duration: 1.5, delay: 2.5 }}
                      className="h-full bg-sky-400"
                    />
                 </div>
                 <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex justify-between">
                    <span>In Transit</span>
                    <span>12 Mins Away</span>
                 </p>
              </div>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
