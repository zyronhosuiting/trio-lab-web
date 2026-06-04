import React from 'react';
import { useLang } from '@/lib/i18n';
import { motion } from 'framer-motion';

export default function StatsSection() {
  const { t, lang } = useLang();
  const isCN = lang === 'zh';

  return (
    <section className="bg-[#F4F4F1] py-20 px-6 md:px-12">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row items-start justify-between gap-12 py-12 border-t border-b border-[#0A0A0A]/10">
          {[
            { val: t('stats.custom'), label: t('stats.customLabel'), desc: t('stats.customDesc') },
            { val: t('stats.fast'), label: t('stats.fastLabel'), desc: t('stats.fastDesc') },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              className="flex-1 group cursor-default"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, delay: idx * 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.span
                className="block text-[#0A0A0A] font-heading font-black text-5xl md:text-7xl tracking-tight origin-left transition-colors duration-300 group-hover:text-brand"
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: idx * 0.2 + 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                {stat.val}
              </motion.span>
              <h3 className={`text-[#0A0A0A] text-lg font-bold mt-2 ${isCN ? 'font-cjk' : 'font-heading'}`}>
                {stat.label}
              </h3>
              <p className={`text-[#4A4A4A] text-sm mt-1 ${isCN ? 'font-cjk' : 'font-body'}`}>
                {stat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}