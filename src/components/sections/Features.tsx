'use client';

import { motion } from 'framer-motion';
import { Leaf, Truck, Sun } from 'lucide-react';
import { FEATURES } from '@/lib/constants';
import { AnimatedSection } from '@/components/ui/AnimatedSection';

const iconMap = {
  leaf: Leaf,
  truck: Truck,
  sun: Sun
};

export function Features() {
  return (
    <AnimatedSection id="features" className="py-32 bg-[#fbfbfd]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {FEATURES.map((feature, index) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={feature.title}
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.6, delay: index * 0.15, ease: [0.25, 0.1, 0.25, 1] as const }
                  }
                }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#ff6b35]/10 flex items-center justify-center mb-6 text-[#ff6b35]">
                  <Icon size={32} />
                </div>
                <h3 className="text-xl font-semibold text-[#1d1d1f] mb-2">{feature.title}</h3>
                <p className="text-[#86868b] text-base leading-relaxed">{feature.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
