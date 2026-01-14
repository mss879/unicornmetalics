'use client';

import { useState } from 'react';
import Preloader from '@/components/preloader';
import HeroVideo from '@/components/hero-video';
import HeroSlider from '@/components/hero-slider';
import Navbar from '@/components/navbar';
import Solutions from '@/components/solutions';
import Brands from '@/components/brands';
import ProductCategories from '@/components/product-categories';
import FeaturedClients from '@/components/featured-clients';
import Footer from '@/components/footer';

export default function Home() {
  const [showPreloader, setShowPreloader] = useState(true);
  const [showVideo, setShowVideo] = useState(false);
  const [showHero, setShowHero] = useState(false);

  const handlePreloaderComplete = () => {
    setShowPreloader(false);
    setShowVideo(true);
  };

  const handleVideoStartExit = () => {
    setShowHero(true);
  };

  const handleVideoComplete = () => {
    setShowVideo(false);
  };

  return (
    <main className="min-h-screen">
      {showPreloader && <Preloader onComplete={handlePreloaderComplete} />}
      {showVideo && (
        <HeroVideo 
          onStartExit={handleVideoStartExit} 
          onComplete={handleVideoComplete} 
        />
      )}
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
