import React from 'react';
import { useLang } from '@/lib/i18n';
import { motion } from 'framer-motion';

// Full lockup logos (icon + wordmark together)
const AI_TOOLS = [
  { name: 'ChatGPT',    logo: 'https://media.base44.com/images/public/6a1fc04c407947a31d9f09c7/b1f24231c_image.png' },
  { name: 'Claude',     logo: 'https://media.base44.com/images/public/6a1fc04c407947a31d9f09c7/e1a47a8e6_image.png' },
  { name: 'Midjourney', logo: 'https://media.base44.com/images/public/6a1fc04c407947a31d9f09c7/d0124966f_image.png' },
  { name: 'Cursor',     logo: 'https://media.base44.com/images/public/6a1fc04c407947a31d9f09c7/b168e53e8_image.png' },
  { name: 'Perplexity', logo: 'https://media.base44.com/images/public/6a1fc04c407947a31d9f09c7/11ffea278_image.png' },
  { name: 'Runway',     logo: 'https://media.base44.com/images/public/6a1fc04c407947a31d9f09c7/970ae9507_image.png' },
  { name: 'Zapier',     logo: 'https://media.base44.com/images/public/6a1fc04c407947a31d9f09c7/6138e3686_image.png' },
  { name: 'Notion',     logo: 'https://media.base44.com/images/public/6a1fc04c407947a31d9f09c7/82fa61505_image.png' },
  { name: 'n8n',        logo: 'https://media.base44.com/images/public/6a1fc04c407947a31d9f09c7/94cbf8a9a_image.png' },
  { name: 'Mixpanel',   logo: 'https://media.base44.com/images/public/6a1fc04c407947a31d9f09c7/bd8ef1711_image.png' },
];

export default function AIEraSection() {
  const { t, lang } = useLang();
  const isCN = lang === 'zh';

  return (
    <section className="bg-[#F4F4F1] py-24 md:py-40 px-6 md:px-12">
      <div className="max-w-[1440px] mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`text-[#0A0A0A]/40 text-sm font-mono tracking-widest uppercase mb-12 ${isCN ? 'font-cjk' : ''}`}
          >
            // {t('aiEra.prefix')}
          </motion.p>
          <div className={`${isCN ? 'font-cjk' : 'font-heading'}`}>
            {[t('aiEra.line1'), t('aiEra.line2'), t('aiEra.line3')].map((line, i) => (
              <motion.h2
                key={i}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.14, ease: [0.22, 1, 0.36, 1] }}
                className={`text-[#0A0A0A] text-2xl md:text-4xl lg:text-5xl font-bold leading-[1.3] tracking-tight max-w-4xl ${i > 0 ? 'mt-2' : ''}`}
              >
                {line}
              </motion.h2>
            ))}
          </div>
        </motion.div>

        {/* AI tool logos — black & white card grid */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 border-l border-t border-[#0A0A0A]/15">
          {AI_TOOLS.map((tool, i) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative flex items-center justify-center h-32 md:h-40 border-r border-b border-[#0A0A0A]/15 bg-white hover:bg-[#F4F4F1] transition-colors duration-300"
            >
              <img
                src={tool.logo}
                alt={tool.name}
                className="max-h-12 md:max-h-16 max-w-[70%] object-contain transition-all duration-300"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}