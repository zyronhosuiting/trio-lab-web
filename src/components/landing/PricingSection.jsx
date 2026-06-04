import React from 'react';
import { useLang } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export default function PricingSection() {
  const { t, lang } = useLang();
  const isCN = lang === 'zh';
  const starter = t('pricing.starter');
  const retainer = t('pricing.retainer');

  return (
    <section className="bg-[#F4F4F1] py-24 md:py-40 px-6 md:px-12">
      <div className="max-w-[1440px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-[#0A0A0A]/40 text-sm font-mono tracking-widest uppercase mb-12">
            // {t('pricing.prefix')}
          </p>
          <h2 className={`text-[#0A0A0A] text-2xl md:text-4xl lg:text-5xl font-bold leading-[1.3] tracking-tight max-w-4xl ${isCN ? 'font-cjk' : 'font-heading'}`}>
            {t('pricing.title')}
          </h2>
          <div className={`mt-6 max-w-2xl space-y-1 ${isCN ? 'font-cjk' : 'font-body'}`}>
            <p className="text-[#4A4A4A] text-base md:text-lg">{t('pricing.subtitle1')}</p>
            <p className="text-[#4A4A4A] text-base md:text-lg">{t('pricing.subtitle2')}</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-20">
          {/* Starter Plan */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8 }}
            className="border border-[#0A0A0A]/10 p-8 md:p-12 bg-white transition-shadow duration-300 hover:border-brand/40 hover:shadow-[0_20px_60px_-20px_rgba(91,42,158,0.25)]"
          >
            <span className={`text-xs font-mono text-[#0A0A0A]/40 tracking-widest uppercase ${isCN ? 'font-cjk' : ''}`}>
              {starter?.label}
            </span>
            <h3 className={`text-[#0A0A0A] text-2xl font-bold mt-3 ${isCN ? 'font-cjk' : 'font-heading'}`}>
              {starter?.type}
            </h3>
            <p className={`text-[#4A4A4A] text-sm mt-4 leading-relaxed ${isCN ? 'font-cjk' : 'font-body'}`}>
              {starter?.desc}
            </p>
            <a
              href="#contact"
              className="inline-block mt-8 px-8 py-3 bg-[#0A0A0A] text-white text-sm font-medium tracking-wide hover:bg-[#222] transition-colors duration-300"
            >
              {starter?.cta}
            </a>
            <div className="mt-10 space-y-3">
              {starter?.features?.map((f, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#0A0A0A] mt-0.5 shrink-0" />
                  <span className={`text-[#4A4A4A] text-sm ${isCN ? 'font-cjk' : 'font-body'}`}>{f}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Retainer Plan */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8 }}
            className="border border-[#0A0A0A] p-8 md:p-12 bg-[#0A0A0A] transition-shadow duration-300 hover:shadow-[0_20px_60px_-15px_rgba(91,42,158,0.5)]"
          >
            <span className="text-xs font-mono text-white/40 tracking-widest uppercase">
              {retainer?.label}
            </span>
            <h3 className={`text-white text-2xl font-bold mt-3 ${isCN ? 'font-cjk' : 'font-heading'}`}>
              {retainer?.type}
            </h3>
            <p className={`text-white/60 text-sm mt-4 leading-relaxed ${isCN ? 'font-cjk' : 'font-body'}`}>
              {retainer?.desc}
            </p>
            <a
              href="#contact"
              className="inline-block mt-8 px-8 py-3 bg-brand text-white text-sm font-medium tracking-wide hover:bg-brand/90 transition-colors duration-300"
            >
              {retainer?.cta}
            </a>
            <div className="mt-10 space-y-3">
              {retainer?.features?.map((f, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-white/60 mt-0.5 shrink-0" />
                  <span className={`text-white/60 text-sm ${isCN ? 'font-cjk' : 'font-body'}`}>{f}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}