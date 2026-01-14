'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Instagram, Linkedin, Twitter, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white pt-20 pb-8 overflow-hidden">
      <div className="container mx-auto px-6">
        
        {/* Top Section: Logo/Title & Socials */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-20 gap-10">
          <Link href="/" className="inline-block group">
             {/* Replaced 'Arnexo' text with Unicode Metalics content/logo */}
             <div className="relative h-16 w-64 md:h-20 md:w-80">
                <Image 
                    src="/uni-logo.png" 
                    alt="Unicorn Metalics" 
                    fill 
                    className="object-contain object-left invert brightness-0 invert" 
                />
            </div>
            {/* Fallback to text if logo has issues, but user asked for logo */}
            {/* <h1 className="text-5xl md:text-7xl font-bold tracking-tighter hover:text-gray-300 transition-colors">
              Unicorn Metalics
            </h1> */}
          </Link>

          <div className="flex flex-col gap-4">
            <span className="text-sm font-semibold uppercase tracking-wider text-gray-400">Follow Us</span>
            <div className="flex gap-4">
              <a href="https://www.facebook.com" className="group flex items-center gap-2 hover:text-gray-300 transition-colors">
                <div className="flex items-center justify-center w-8 h-8 rounded-full border border-white/20 group-hover:bg-white group-hover:text-black transition-all">
                  <Facebook className="w-4 h-4" />
                </div>
                <span className="text-sm hidden group-hover:block transition-all">facebook</span>
              </a>
              <a href="https://www.linkedin.com" className="group flex items-center gap-2 hover:text-gray-300 transition-colors">
                 <div className="flex items-center justify-center w-8 h-8 rounded-full border border-white/20 group-hover:bg-white group-hover:text-black transition-all">
                  <Linkedin className="w-4 h-4" />
                </div>
                <span className="text-sm hidden group-hover:block transition-all">linkedin</span>
              </a>
              <a href="https://www.instagram.com" className="group flex items-center gap-2 hover:text-gray-300 transition-colors">
                 <div className="flex items-center justify-center w-8 h-8 rounded-full border border-white/20 group-hover:bg-white group-hover:text-black transition-all">
                  <Instagram className="w-4 h-4" />
                </div>
                <span className="text-sm hidden group-hover:block transition-all">instagram</span>
              </a>
              <a href="https://x.com" className="group flex items-center gap-2 hover:text-gray-300 transition-colors">
                 <div className="flex items-center justify-center w-8 h-8 rounded-full border border-white/20 group-hover:bg-white group-hover:text-black transition-all">
                  <Twitter className="w-4 h-4" />
                </div>
                <span className="text-sm hidden group-hover:block transition-all">x</span>
              </a>
            </div>
          </div>
        </div>

        <div className="w-full h-px bg-white/10 mb-16"></div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 mb-20">
          
          {/* Newsletter Form */}
          <div className="lg:col-span-5">
            <h3 className="text-2xl font-semibold mb-8">Subscribe to our newsletter</h3>
            <form className="space-y-4">
              <Input 
                type="text" 
                placeholder="YOUR NAME" 
                className="bg-transparent border-t-0 border-x-0 border-b border-white/20 rounded-none px-0 py-6 text-white placeholder:text-gray-500 focus-visible:ring-0 focus-visible:border-white transition-colors"
              />
              <div className="relative">
                <Input 
                  type="email" 
                  placeholder="YOUR EMAIL" 
                   className="bg-transparent border-t-0 border-x-0 border-b border-white/20 rounded-none px-0 py-6 text-white placeholder:text-gray-500 focus-visible:ring-0 focus-visible:border-white transition-colors pr-12"
                />
                <button 
                    type="submit"
                    className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center text-black hover:scale-110 transition-transform"
                >
                    <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>

          {/* Links Section */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-12">
            
            {/* Quick Links */}
            <div className="flex flex-col gap-6">
              <h6 className="text-lg font-semibold">Quick links</h6>
              <nav className="flex flex-col gap-4">
                <Link href="/" className="text-gray-400 hover:text-white transition-colors relative group w-fit">
                    Home
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-white transition-all group-hover:w-full"></span>
                </Link>
                <Link href="/about" className="text-gray-400 hover:text-white transition-colors relative group w-fit">
                    About Us
                     <span className="absolute -bottom-1 left-0 w-0 h-px bg-white transition-all group-hover:w-full"></span>
                </Link>
                <Link href="/products" className="text-gray-400 hover:text-white transition-colors relative group w-fit">
                    Products
                     <span className="absolute -bottom-1 left-0 w-0 h-px bg-white transition-all group-hover:w-full"></span>
                </Link>
                 <Link href="/contact" className="text-gray-400 hover:text-white transition-colors relative group w-fit">
                    Contact Us
                     <span className="absolute -bottom-1 left-0 w-0 h-px bg-white transition-all group-hover:w-full"></span>
                </Link>
              </nav>
            </div>

            {/* Product Categoires (Replacing Utility Pages with something more useful) */}
            <div className="flex flex-col gap-6">
               <h6 className="text-lg font-semibold">Products</h6>
               <nav className="flex flex-col gap-4">
                  <Link href="/products" className="text-gray-400 hover:text-white transition-colors relative group w-fit">
                    All Products
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-white transition-all group-hover:w-full"></span>
                  </Link>
                   <Link href="/products#brands" className="text-gray-400 hover:text-white transition-colors relative group w-fit">
                    Our Brands
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-white transition-all group-hover:w-full"></span>
                  </Link>
                  {/* Keeping some of original structure as placeholders if needed */}
                   <span className="text-gray-600 cursor-not-allowed">Product Catalogue</span>
               </nav>
            </div>

            {/* Address & Contact */}
            <div className="flex flex-col gap-8">
               <div className="flex flex-col gap-4">
                  <h6 className="text-lg font-semibold">Address</h6>
                  <p className="text-gray-400 leading-relaxed">
                    Unicorn Metalics<br/>
                    Professional Tools & Equipment<br/>
                    Sri Lanka
                  </p>
               </div>
               
               <div className="flex flex-col gap-4">
                  <h6 className="text-lg font-semibold">Contact</h6>
                  <div className="flex flex-col gap-2">
                    <a href="tel:+94112345678" className="text-gray-400 hover:text-white transition-colors w-fit">
                        (011) 234 5678
                    </a>
                  </div>
               </div>
            </div>

          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
           <div>
             Designed by: <a href="#" className="text-gray-400 hover:text-white transition-colors">ARC AI</a>
           </div>
           <div>
             Powered by: <a href="https://nextjs.org" className="text-gray-400 hover:text-white transition-colors">Next.js</a>
           </div>
        </div>

      </div>
    </footer>
  );
}
