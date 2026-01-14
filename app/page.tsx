'use client';

import { useState } from 'react';
import Preloader from '@/components/preloader';
import HeroSlider from '@/components/hero-slider';
import Navbar from '@/components/navbar';
import Solutions from '@/components/solutions';
import Brands from '@/components/brands';
import ProductCategories from '@/components/product-categories';
import FeaturedClients from '@/components/featured-clients';
import Footer from '@/components/footer';

export default function Home() {
  const [showPreloader, setShowPreloader] = useState(true);
  const [showHero, setShowHero] = useState(false);

  const handlePreloaderComplete = () => {
    setShowPreloader(false);
    setShowHero(true);
  };

  return (
    <main className="min-h-screen">
      {showPreloader && <Preloader onComplete={handlePreloaderComplete} />}
      {showHero && (
        <>
          <Navbar />
          <HeroSlider />
          <Solutions />
          <Brands />
          <ProductCategories />
          <FeaturedClients />
          <Footer />
        </>
      )}
    </main>
  );
}
