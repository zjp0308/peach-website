'use client';

import { motion } from 'framer-motion';
import { QUALITY_DATA } from '@/lib/constants';
import { AnimatedSection, FadeInUp } from '@/components/ui/AnimatedSection';

export function Quality() {
  return (
    <AnimatedSection id="quality" className="py-32 bg-[#fbfbfd]">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <FadeInUp className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#1d1d1f] mb-4">
            品质，看得见
          </h2>
        </FadeInUp>

        <div className="space-y-8">
          {QUALITY_DATA.map((item, index) => (
            <FadeInUp key={item.label} delay={index * 0.1} className="space-y-3">
              <div className="flex justify-between items-end">
                <span className="text-lg font-medium text-[#1d1d1f]">{item.label}</span>
                <span className="text-2xl font-bold text-[#ff6b35]">{item.value}</span>
              </div>
              <div className="h-3 bg-[#e5e5e7] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: "0%" }}
                  whileInView={{ width: `${item.percent}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: "easeOut", delay: index * 0.1 }}
                  className="h-full bg-gradient-to-r from-[#ff6b35] to-[#ff9a5c] rounded-full"
                />
              </div>
            </FadeInUp>
          ))}
        </div>

        <FadeInUp className="mt-16 grid grid-cols-2 gap-8">
          <div className="text-center p-8 bg-white rounded-2xl shadow-sm">
            <p className="text-4xl font-bold text-[#ff6b35] mb-2">仅 6 小时</p>
            <p className="text-[#86868b]">从采摘到装箱</p>
          </div>
          <div className="text-center p-8 bg-white rounded-2xl shadow-sm">
            <p className="text-4xl font-bold text-[#2d9a5e] mb-2">0 项</p>
            <p className="text-[#86868b]">农残检测超标</p>
          </div>
        </FadeInUp>
      </div>
    </AnimatedSection>
  );
}
