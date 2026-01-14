'use client';

import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';

const stats = [
  {
    number: "10+",
    label: "Global Brands"
  },
  {
    number: "2000+",
    label: "Products Available"
  },
  {
    number: "46+",
    label: "Years Experience"
  }
];

export default function Solutions() {
  return (
    <section id="solutions" className="pt-40 pb-24 bg-gray-50/50">
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* Top Section */}
        <div className="grid lg:grid-cols-[400px_1fr] gap-12 lg:gap-20 items-center mb-24 relative">
          
          {/* Image Column */}
          <div className="relative w-full h-[400px] z-10 translate-x-6">
            <Image 
              src="/tool-img.png"
              alt="Tool Image"
              fill
              className="object-contain"
              style={{ 
                transform: "scale(-1.5, 1.5) rotate(-25deg) translateY(50px)",
                filter: "drop-shadow(20px 20px 20px rgba(0,0,0,0.5))"
              }}
            />
          </div>

          {/* Text Column */}
          <div className="flex flex-col gap-8">
            <div className="space-y-6">
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                For nearly five decades, we've been the preferred choice for manufacturing facilities, engineering workshops, automotive service centers, and maintenance departments across Sri Lanka.
              </p>

              <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                <p className="text-lg text-black font-semibold leading-relaxed">
                  Unlike other suppliers, <span className="text-black font-extrabold">we guarantee 100% authentic products</span>—zero counterfeits, zero compromises on quality.
                </p>
              </div>

              <div className="flex flex-col gap-4 mt-2">
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center shrink-0 mt-0.5 text-sm">✓</div>
                  <p className="text-gray-700"><span className="font-bold text-black">Genuine Guarantee</span> – Only authentic products with full manufacturer warranty</p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center shrink-0 mt-0.5 text-sm">✓</div>
                  <p className="text-gray-700"><span className="font-bold text-black">Competitive Pricing</span> – Direct distributor = best value guaranteed</p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center shrink-0 mt-0.5 text-sm">✓</div>
                  <p className="text-gray-700"><span className="font-bold text-black">Flexible Shopping</span> – Online store, physical showroom, phone orders, or home delivery</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="border-t border-gray-300">
          <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-300">
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="flex flex-col items-center justify-center p-12 text-center"
              >
                <span className="text-6xl md:text-7xl font-medium text-black mb-4">
                  {stat.number}
                </span>
                <p className="text-black font-medium text-base md:text-lg max-w-[200px] leading-tight">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
