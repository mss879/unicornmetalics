'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const categories = [
  "Hand Tools",
  "Electric Power Tools & Accessories",
  "Pneumatic Power Tools & Accessories",
  "Precision Tools",
  "Measuring Equipment & Machine Cutting Tools",
  "Lubricating Equipment & Fasteners",
  "Transmission Belts",
  "Welding & Garage Equipment",
  "Maintenance Aids & Lubricants",
  "Pneumatic Fittings",
  "Safety Wear",
  "Hydraulic Cylinders & Pumps",
  "Packing & Insulating Materials",
  "Electric Motors & Gear Drives"
];

export default function ProductCategories() {
  return (
    <section id="product-categories" className="py-24 bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200">
      <div className="container mx-auto px-6 mb-16 text-center">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">PRODUCT CATEGORIES</h2>
        <div className="w-24 h-1 bg-black mx-auto"></div>
      </div>

      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group relative flex items-center justify-center min-h-[140px] overflow-hidden rounded-xl cursor-pointer bg-white/40 backdrop-blur-md border border-white/50 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {/* Sliding Overlay */}
              <div className="absolute inset-0 bg-black transform -translate-x-[101%] transition-transform duration-500 ease-out group-hover:translate-x-0" />

              {/* Content */}
              <div className="relative z-10 flex items-center justify-center p-8 text-center w-full">
                <div className="flex flex-col">
                  {/* We removed the icon as requested */}
                  <h3 className="text-xl font-semibold text-black transition-colors duration-300 group-hover:text-white">
                    {category}
                  </h3>
                </div>
                
                {/* Arrow Icon */}
                <div className="absolute right-6 transform scale-0 transition-transform duration-300 group-hover:scale-100">
                  <ArrowUpRight className="w-6 h-6 text-white" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
