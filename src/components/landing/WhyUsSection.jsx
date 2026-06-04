import React from 'react';
import { useLang } from '@/lib/i18n';
import { motion } from 'framer-motion';

export default function WhyUsSection() {
  const { t, lang } = useLang();
  const isCN = lang === 'zh';
  const points = t('whyUs.points');

  return (
    <section id="about" className="bg-[#F4F4F1] py-24 md:py-40 px-6 md:px-12">
      <div className="max-w-[1440px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
        >
          <p className={`text-[#0A0A0A]/40 text-sm font-mono tracking-widest uppercase mb-12`}>
            // {t('whyUs.prefix')}
          </p>
          <h2 className={`text-[#0A0A0A] text-2xl md:text-4xl lg:text-5xl font-bold leading-[1.3] tracking-tight max-w-4xl ${isCN ? 'font-cjk' : 'font-heading'}`}>
            {t('whyUs.title')}
          </h2>
          <div className={`mt-8 max-w-2xl space-y-2 ${isCN ? 'font-cjk' : 'font-body'}`}>
            <p className="text-[#4A4A4A] text-base md:text-lg leading-relaxed">{t('whyUs.subtitle1')}</p>
            <p className="text-[#4A4A4A] text-base md:text-lg leading-relaxed">{t('whyUs.subtitle2')}</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">
          {Array.isArray(points) && points.map((point, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group border-t-2 border-[#0A0A0A]/10 pt-8 transition-all duration-300 hover:border-brand hover:-translate-y-1"
            >
              <span className="text-[#0A0A0A] font-mono text-xs font-bold transition-colors duration-300 group-hover:text-brand">{point.num}.</span>
              <h3 className={`text-[#0A0A0A] text-base font-bold mt-3 mb-2 ${isCN ? 'font-cjk' : 'font-heading'}`}>
                {point.title}
              </h3>
              <p className={`text-[#4A4A4A] text-sm leading-relaxed ${isCN ? 'font-cjk' : 'font-body'}`}>
                {point.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}