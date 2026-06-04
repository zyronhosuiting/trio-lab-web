import React from 'react';
import { useLang } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function BeliefsSection() {
  const { t, lang } = useLang();
  const isCN = lang === 'zh';
  const links = t('beliefs.links');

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
            // {t('beliefs.prefix')}
          </p>
          <h2 className={`text-[#0A0A0A] text-2xl md:text-4xl lg:text-5xl font-bold leading-[1.3] tracking-tight max-w-4xl ${isCN ? 'font-cjk' : 'font-heading'}`}>
            {t('beliefs.title1')}
            <br />
            {t('beliefs.title2')}
            <br />
            {t('beliefs.title3')}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={`mt-12 max-w-2xl space-y-4 ${isCN ? 'font-cjk' : 'font-body'}`}
        >
          <p className="text-[#4A4A4A] text-base md:text-lg leading-relaxed">
            {t('beliefs.desc1')}
          </p>
          <p className="text-[#4A4A4A] text-base md:text-lg leading-relaxed">
            {t('beliefs.desc2')}
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-4 mt-12">
          {Array.isArray(links) && links.map((link, idx) => (
            <motion.a
              key={idx}
              href={link.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.02 }}
              className={`group flex items-center gap-3 px-6 py-4 border border-[#0A0A0A]/15 hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-all duration-300 text-sm font-medium ${isCN ? 'font-cjk' : 'font-body'}`}
            >
              <span className="text-[#0A0A0A]/30 group-hover:text-white/30">//</span>
              {link.label}
              <ArrowRight className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}