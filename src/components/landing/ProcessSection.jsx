import React from 'react';
import { useLang } from '@/lib/i18n';
import { motion } from 'framer-motion';

export default function ProcessSection() {
  const { t, lang } = useLang();
  const isCN = lang === 'zh';
  const steps = t('process.steps');

  return (
    <section className="bg-[#F4F4F1] py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-[1440px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
        >
          <p className={`text-[#0A0A0A]/40 text-sm font-mono tracking-widest uppercase mb-6`}>
            // {t('process.title')}
          </p>
          <p className={`text-[#4A4A4A] text-base md:text-lg max-w-2xl leading-relaxed ${isCN ? 'font-cjk' : 'font-body'}`}>
            {t('process.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {Array.isArray(steps) && steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: idx * 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="group border-t-2 border-[#0A0A0A] pt-8 transition-all duration-300 hover:border-brand hover:-translate-y-1"
            >
              <span className="text-[#0A0A0A]/30 font-mono text-xs transition-colors duration-300 group-hover:text-brand">0{idx + 1}</span>
              <h3 className={`text-[#0A0A0A] text-lg font-bold mt-4 mb-3 ${isCN ? 'font-cjk' : 'font-heading'}`}>
                {step.title}
              </h3>
              <p className={`text-[#4A4A4A] text-sm leading-relaxed ${isCN ? 'font-cjk' : 'font-body'}`}>
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}