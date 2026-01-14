'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const row1 = [
  { src: '/brands/brand-ceratzit.jpg', alt: 'Ceratzit' },
  { src: '/brands/brand-crescent-tools.jpg', alt: 'Crescent Tools' },
  { src: '/brands/brand-groz.png', alt: 'Groz' },
  { src: '/brands/brand-m10-tools.png', alt: 'M10 Tools' },
];

const row2 = [
  { src: '/brands/brand-mitutoyo.png', alt: 'Mitutoyo' },
  { src: '/brands/brand-shuters.png', alt: 'Shuters' },
  { src: '/brands/brand-tramontina.png', alt: 'Tramontina' },
  { src: '/brands/tritorc.png', alt: 'Tritorc' },
];

// Duplicate arrays to ensure smooth infinite scrolling
const extendedRow1 = [...row1, ...row1, ...row1, ...row1, ...row1, ...row1];
const extendedRow2 = [...row2, ...row2, ...row2, ...row2, ...row2, ...row2];

export default function Brands() {
  return (
    <section id="brands" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6 mb-16 text-center">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">BRANDS</h2>
        <div className="w-24 h-1 bg-black mx-auto"></div>
      </div>

      <div className="flex flex-col gap-16">
        {/* Row 1 - Scroll Left */}
        <div 
          className="relative flex w-full overflow-hidden"
          style={{ maskImage: 'linear-gradient(to right, transparent, black 25%, black 75%, transparent)', WebkitMaskImage: 'linear-gradient(to right, transparent, black 25%, black 75%, transparent)' }}
        >
          <motion.div
            className="flex gap-10 items-center whitespace-nowrap"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ 
              repeat: Infinity, 
              ease: "linear", 
              duration: 40 
            }}
          >
            {extendedRow1.map((brand, i) => (
              <div 
                key={`row1-${i}`} 
                className="relative w-[300px] h-[150px] shrink-0"
              >
                <Image 
                  src={brand.src} 
                  alt={brand.alt} 
                  fill 
                  className="object-contain" // Keep aspect ratio
                />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Row 2 - Scroll Right */}
        <div 
          className="relative flex w-full overflow-hidden"
          style={{ maskImage: 'linear-gradient(to right, transparent, black 25%, black 75%, transparent)', WebkitMaskImage: 'linear-gradient(to right, transparent, black 25%, black 75%, transparent)' }}
        >
          <motion.div
            className="flex gap-10 items-center whitespace-nowrap"
            animate={{ x: ["-50%", "0%"] }}
            transition={{ 
              repeat: Infinity, 
              ease: "linear", 
              duration: 40 
            }}
          >
            {extendedRow2.map((brand, i) => (
              <div 
                key={`row2-${i}`} 
                className="relative w-[300px] h-[150px] shrink-0"
              >
                <Image 
                  src={brand.src} 
                  alt={brand.alt} 
                  fill 
                  className="object-contain"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
