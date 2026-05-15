import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { Features } from '@/components/sections/Features';
import { Taste } from '@/components/sections/Taste';
import { Quality } from '@/components/sections/Quality';
import { Timeline } from '@/components/sections/Timeline';
import { OrchardStory } from '@/components/sections/OrchardStory';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <Navbar />
      <Hero />
      <Features />
      <Taste />
      <Quality />
      <Timeline />
      <OrchardStory />
      <Footer />
    </main>
  );
}
