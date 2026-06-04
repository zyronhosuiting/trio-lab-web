import React, { useState } from 'react';
import { useLang } from '@/lib/i18n';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

function FAQItem({ item, isCN }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-t border-[#0A0A0A]/10">
      <button
        onClick={() => setOpen(!open)}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className={`text-[#0A0A0A] text-base md:text-lg font-medium pr-8 ${isCN ? 'font-cjk' : 'font-heading'}`}>
          {item.q}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-[#0A0A0A]/40 shrink-0 transition-transform duration-300 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className={`text-[#4A4A4A] text-sm md:text-base leading-relaxed pb-6 max-w-2xl ${isCN ? 'font-cjk' : 'font-body'}`}>
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQSection() {
  const { t, lang } = useLang();
  const isCN = lang === 'zh';
  const items = t('faq.items');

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
            // {t('faq.prefix')}
          </p>
          <h2 className={`text-[#0A0A0A] text-2xl md:text-4xl lg:text-5xl font-bold leading-[1.3] tracking-tight max-w-3xl ${isCN ? 'font-cjk' : 'font-heading'}`}>
            {t('faq.title')}
          </h2>
          <p className={`text-[#4A4A4A] text-base md:text-lg mt-6 max-w-2xl ${isCN ? 'font-cjk' : 'font-body'}`}>
            {t('faq.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-20">
          {/* FAQ Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="bg-[#0A0A0A] p-8 sticky top-24">
              <h3 className={`text-white text-lg font-bold ${isCN ? 'font-cjk' : 'font-heading'}`}>
                {t('faq.sideTitle')}
              </h3>
              <p className={`text-white/50 text-sm mt-3 leading-relaxed ${isCN ? 'font-cjk' : 'font-body'}`}>
                {t('faq.sideDesc')}
              </p>
              <a
                href="#contact"
                className={`inline-block mt-6 px-6 py-2.5 bg-white text-[#0A0A0A] text-sm font-medium tracking-wide hover:bg-white/90 transition-colors duration-300 ${isCN ? 'font-cjk' : ''}`}
              >
                {t('faq.sideCta')}
              </a>
            </div>
          </motion.div>

          {/* FAQ items */}
          <div className="lg:col-span-2">
            {Array.isArray(items) && items.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.6, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
              >
                <FAQItem item={item} isCN={isCN} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}