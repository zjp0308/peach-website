'use client';

import { SITE_INFO } from '@/lib/constants';

export function Footer() {
  const links = ['品牌介绍', '果园故事', '常见问题', '联系我们'];

  return (
    <footer className="bg-[#1d1d1f] text-[#86868b] py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Links */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-12 mb-12">
          {links.map((link) => (
            <a
              key={link}
              href="#"
              className="text-sm hover:text-white transition-colors"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-white/10 mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <div className="text-center md:text-left">
            <p>© {new Date().getFullYear()} {SITE_INFO.name}. 产地直供，新鲜到家.</p>
          </div>
          <div className="text-center md:text-right">
            <p>合作咨询：{SITE_INFO.contact.email}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
