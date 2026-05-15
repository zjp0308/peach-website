'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { TIMELINE, IMAGES } from '@/lib/constants';
import { AnimatedSection, FadeInUp } from '@/components/ui/AnimatedSection';

export function Timeline() {
  return (
    <AnimatedSection id="timeline" className="py-32 bg-[#0a0a0a] text-white">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <FadeInUp className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            24 小时，从枝头到你的桌上
          </h2>
        </FadeInUp>

        <div className="relative">
          {/* Line */}
          <div className="hidden md:block absolute top-8 left-0 right-0 h-0.5 bg-white/20" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {TIMELINE.map((item, index) => (
              <FadeInUp key={item.time} delay={index * 0.15} className="flex flex-col items-center text-center">
                {/* Dot */}
                <div className="w-4 h-4 rounded-full bg-[#ff6b35] ring-4 ring-[#0a0a0a] z-10 mb-6" />
                
                {/* Time */}
                <span className="text-3xl font-bold text-[#ff6b35] mb-3">{item.time}</span>
                
                {/* Content */}
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-[#86868b] text-sm leading-relaxed mb-6">{item.desc}</p>
                
                {/* Image */}
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden">
                  <Image
                    src={IMAGES.timeline[index]}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 90vw, 200px"
                  />
                  <div className="absolute inset-0 bg-black/10" />
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
