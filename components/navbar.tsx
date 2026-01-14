'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center">
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 1.5 }}
        className="bg-white px-6 py-3 rounded-b-[2.5rem] shadow-lg flex items-center justify-between w-full max-w-7xl"
      >
        <Link href="/" className="relative w-48 h-14 shrink-0">
          <Image
            src="/uni-logo.png"
            alt="Unicorn Metalics"
            fill
            className="object-contain"
            priority
          />
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-bold tracking-wide capitalize text-black/80 mr-8">
          <Link href="/" className="hover:text-black transition-colors">
            Home
          </Link>
          <Link href="/about" className="hover:text-black transition-colors">
            About Us
          </Link>
          <Link href="/products" className="hover:text-black transition-colors">
            Products
          </Link>
          <Link href="/contact" className="hover:text-black transition-colors">
            Contact Us
          </Link>
        </div>

        <button className="md:hidden text-black">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </motion.nav>
    </header>
  );
}
