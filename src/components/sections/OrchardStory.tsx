'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ORCHARD_STORY, IMAGES } from '@/lib/constants';
import { AnimatedSection, FadeInUp } from '@/components/ui/AnimatedSection';

export function OrchardStory() {
  return (
    <AnimatedSection id="orchard" className="relative py-40 bg-[#1a1a2e] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={IMAGES.orchard}
          alt="果园风景"
          fill
          className="object-cover opacity-30"
          sizes="100vw"
          priority
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a2e] via-transparent to-[#0a0a0a]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center text-white">
        <FadeInUp>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-8">
            {ORCHARD_STORY.title}
          </h2>
        </FadeInUp>

        <FadeInUp delay={0.2}>
          <div className="space-y-2 mb-12">
            <p className="text-xl font-medium text-[#ff9a5c]">{ORCHARD_STORY.farmer}</p>
            <p className="text-[#86868b]">{ORCHARD_STORY.years}</p>
          </div>
        </FadeInUp>

        <FadeInUp delay={0.3}>
          <blockquote className="text-2xl md:text-3xl font-light italic text-[#f5f5f7] mb-12">
            "{ORCHARD_STORY.quote}"
          </blockquote>
        </FadeInUp>

        <FadeInUp delay={0.4}>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-lg font-medium text-[#ff6b35] hover:text-[#ff9a5c] transition-colors"
          >
            {ORCHARD_STORY.cta} →
          </a>
        </FadeInUp>
      </div>
    </AnimatedSection>
  );
}
