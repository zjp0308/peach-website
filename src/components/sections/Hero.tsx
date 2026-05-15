'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { SITE_INFO, IMAGES } from '@/lib/constants';
import { ChevronDown } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-[#0a0a0a] text-white overflow-hidden pt-16">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#ff6b35]/10 via-[#0a0a0a] to-[#0a0a0a] pointer-events-none" />

      {/* Hero Image */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] as const }}
        className="relative w-full max-w-4xl px-4 mb-8"
      >
        <div className="relative aspect-[3/2] rounded-3xl overflow-hidden shadow-2xl">
          <Image
            src={IMAGES.hero}
            alt="新鲜油桃特写"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
          />
          {/* Overlay gradient for depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        </div>
      </motion.div>

      {/* Text Content */}
      <div className="text-center z-10 max-w-3xl px-4">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4"
        >
          {SITE_INFO.tagline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
          className="text-xl md:text-2xl text-[#86868b] font-light mb-8"
        >
          {SITE_INFO.subTagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <a
            href="#features"
            className="inline-flex items-center gap-2 text-lg font-medium text-[#ff6b35] hover:text-[#ff9a5c] transition-colors group"
          >
            了解更多
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown size={20} />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
