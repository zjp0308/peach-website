'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { TASTE_CARDS } from '@/lib/constants';
import { AnimatedSection, FadeInUp } from '@/components/ui/AnimatedSection';

export function Taste() {
  return (
    <AnimatedSection id="taste" className="py-32 bg-[#1a1a2e] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <FadeInUp className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
            一口咬下去
          </h2>
          <p className="text-xl text-[#86868b] font-light">
            是阳光的味道
          </p>
        </FadeInUp>

        {/* Horizontal Scroll Cards */}
        <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory scrollbar-hide -mx-6 px-6">
          {TASTE_CARDS.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex-none w-72 md:w-80 snap-center"
            >
              <div className="bg-[#2a2a3e] rounded-3xl overflow-hidden h-[28rem] flex flex-col">
                {/* Image Area */}
                <div className="relative flex-1 overflow-hidden">
                  <Image
                    src={card.img}
                    alt={card.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 80vw, 320px"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2a2a3e] via-transparent to-transparent" />
                </div>
                {/* Content */}
                <div className="relative -mt-20 p-6 z-10">
                  <h3 className="text-3xl font-bold mb-1">{card.title}</h3>
                  <p className="text-sm text-[#86868b] uppercase tracking-wider mb-2">{card.subtitle}</p>
                  <p className="text-[#f5f5f7] text-sm">{card.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </AnimatedSection>
  );
}
