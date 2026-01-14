'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function HeroSlider() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-black rounded-b-[3.5rem] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] z-10">
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: "easeInOut" }}
      >
        <div className="relative h-full w-full overflow-hidden">
          <Image
            src="/hero-image.jpeg"
            alt="Hero"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="absolute inset-0 flex justify-between px-[5%] pointer-events-none">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="w-[1px] h-full bg-white/10" />
          ))}
        </div>

        <div className="absolute inset-0 flex items-end justify-start">
          <div className="container mx-auto pl-2 pr-8 max-w-7xl pb-64">
            <div className="flex flex-col items-start justify-end max-w-4xl">
              <motion.h1
                className="font-protest tracking-wide text-white text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight"
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.5 }}
              >
                Professional Tools & Equipment
              </motion.h1>
            </div>
          </div>
        </div>

        <motion.div
          className="hidden lg:flex absolute bottom-24 right-12 xl:right-24"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.8 }}
        >
          <Link
            href="/contact"
            className="group flex items-center gap-6 bg-white p-8 hover:bg-black transition-colors duration-300 rounded-3xl"
          >
            <div className="flex flex-col gap-2">
              <h3 className="text-2xl font-semibold text-black group-hover:text-white max-w-xs">
                Sri Lanka's Trusted Supplier Since 1977
              </h3>
            </div>
            <div className="relative w-16 h-16 rounded-full border-2 border-black group-hover:border-white flex items-center justify-center overflow-hidden">
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                whileHover={{ scale: 0, x: '-60%', y: '74%' }}
                transition={{ duration: 0.3 }}
              >
                <ArrowRight className="w-6 h-6 text-black group-hover:text-white rotate-45" />
              </motion.div>
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                initial={{ scale: 0, x: '-60%', y: '74%' }}
                whileHover={{ scale: 1, x: 0, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <ArrowRight className="w-6 h-6 text-white rotate-45" />
              </motion.div>
            </div>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
