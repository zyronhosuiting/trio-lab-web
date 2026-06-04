import React from 'react';
import { useLang } from '@/lib/i18n';
import { motion } from 'framer-motion';

export default function ServicesSection() {
  const { t, lang } = useLang();
  const isCN = lang === 'zh';
  const items = t('services.items');

  return (
    <section id="services" className="bg-[#F4F4F1] py-24 md:py-40 px-6 md:px-12">
      <div className="max-w-[1440px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
        >
          <p className={`text-[#0A0A0A]/40 text-sm font-mono tracking-widest uppercase mb-12 ${isCN ? 'font-cjk' : ''}`}>
            // {t('services.prefix')}
          </p>
          <h2 className={`text-[#0A0A0A] text-2xl md:text-4xl lg:text-5xl font-bold leading-[1.3] tracking-tight max-w-4xl ${isCN ? 'font-cjk' : 'font-heading'}`}>
            {t('services.title1')}
            <br />
            {t('services.title2')}
            <br />
            {t('services.title3')}
          </h2>
        </motion.div>

        <div className="mt-20 space-y-0">
          {Array.isArray(items) && items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="border-t border-[#0A0A0A]/10 py-12 md:py-16 group transition-all duration-500 hover:bg-white hover:border-brand/40 hover:px-6 md:hover:px-10 hover:-mx-6 md:hover:-mx-10"
            >
              <div className="flex flex-col md:flex-row md:gap-16">
                <div className="flex items-start gap-4 md:w-1/3 mb-6 md:mb-0">
                  <span className="text-[#0A0A0A]/30 font-mono text-xs tracking-widest transition-colors duration-300 group-hover:text-brand">
                    // {item.num}
                  </span>
                  <h3 className={`text-[#0A0A0A] text-xl md:text-2xl font-bold tracking-tight transition-transform duration-300 group-hover:translate-x-1 ${isCN ? 'font-cjk' : 'font-heading'}`}>
                    {item.title}
                  </h3>
                </div>
                <div className="md:w-2/3">
                  <p className={`text-[#4A4A4A] text-base md:text-lg leading-relaxed max-w-2xl ${isCN ? 'font-cjk' : 'font-body'}`}>
                    {item.desc}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-6">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-3 py-1 text-xs border border-[#0A0A0A]/15 text-[#0A0A0A]/60 transition-colors duration-300 group-hover:border-brand/30 group-hover:text-brand ${isCN ? 'font-cjk' : 'font-mono'}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}