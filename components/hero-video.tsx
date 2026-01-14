'use client';

import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

interface HeroVideoProps {
  onComplete: () => void;
  onStartExit?: () => void;
}

export default function HeroVideo({ onComplete, onStartExit }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleEnded = () => {
      setIsExiting(true);
      if (onStartExit) onStartExit();
      setTimeout(onComplete, 0); // Immediate transition
    };

    video.addEventListener('ended', handleEnded);
    
    // Auto-play the video
    video.play().catch(err => {
      console.log('Autoplay prevented:', err);
      // If autoplay fails, skip to hero section after 5 seconds
      setTimeout(() => {
        setIsExiting(true);
        if (onStartExit) onStartExit();
        setTimeout(onComplete, 0);
      }, 5000);
    });

    return () => {
      video.removeEventListener('ended', handleEnded);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-40 bg-black"
      initial={{ opacity: 1 }}
      animate={{ opacity: isExiting ? 0 : 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <motion.video
        ref={videoRef}
        className="w-full h-full object-cover"
        muted
        playsInline
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <source src="/newhero-video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </motion.video>
    </motion.div>
  );
}
