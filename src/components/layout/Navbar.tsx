'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { SITE_INFO } from '@/lib/constants';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['果园故事', '品质', '口感', '联系我们'];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav
        className={`max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between transition-all duration-300 ${
          isScrolled
            ? 'backdrop-blur-xl bg-[#0a0a0a]/80 rounded-b-2xl shadow-lg'
            : 'bg-transparent'
        }`}
      >
        {/* Logo */}
        <a href="#" className="text-xl font-bold tracking-tight text-white hover:opacity-80 transition-opacity">
          {SITE_INFO.name}
        </a>

        {/* Desktop Nav */}
        <ul className="hidden md:flex gap-8 text-sm font-medium text-[#f5f5f7]/80">
          {navLinks.map((link) => (
            <li key={link}>
              <a
                href={`#${link}`}
                className="hover:text-white transition-colors"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0a0a0a]/95 backdrop-blur-xl border-t border-white/10 overflow-hidden"
          >
            <ul className="flex flex-col gap-4 px-6 py-8 text-lg font-medium text-[#f5f5f7]/90">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <a
                    href={`#${link}`}
                    className="block py-2 border-b border-white/10 hover:text-white transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
