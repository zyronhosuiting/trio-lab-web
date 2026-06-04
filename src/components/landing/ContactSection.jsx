import React, { useState } from 'react';
import { useLang } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

export default function ContactSection() {
  const { t, lang } = useLang();
  const isCN = lang === 'zh';
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="bg-[#0A0A0A] py-24 md:py-40 px-6 md:px-12">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24">
          {/* Left: Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-white/30 text-sm font-mono tracking-widest uppercase mb-12">
              // {t('contact.prefix')}
            </p>
            <h2 className={`text-white text-3xl md:text-5xl lg:text-6xl font-bold leading-[1.2] tracking-tight ${isCN ? 'font-cjk' : 'font-heading'}`}>
              {t('contact.title1')}
              <br />
              {t('contact.title2')}
            </h2>
            <div className={`mt-8 space-y-2 ${isCN ? 'font-cjk' : 'font-body'}`}>
              <p className="text-white/50 text-base md:text-lg">{t('contact.desc1')}</p>
              <p className="text-white/50 text-base md:text-lg">{t('contact.desc2')}</p>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <label className={`text-white/40 text-xs tracking-widest uppercase block mb-3 ${isCN ? 'font-cjk' : 'font-mono'}`}>
                  {t('contact.nameLabel')}
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder={t('contact.namePlaceholder')}
                  className={`w-full bg-transparent border-b border-white/20 text-white text-lg py-3 focus:outline-none focus:border-white/60 transition-colors placeholder:text-white/15 ${isCN ? 'font-cjk' : 'font-body'}`}
                />
              </div>
              <div>
                <label className={`text-white/40 text-xs tracking-widest uppercase block mb-3 ${isCN ? 'font-cjk' : 'font-mono'}`}>
                  {t('contact.emailLabel')}
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder={t('contact.emailPlaceholder')}
                  className={`w-full bg-transparent border-b border-white/20 text-white text-lg py-3 focus:outline-none focus:border-white/60 transition-colors placeholder:text-white/15 ${isCN ? 'font-cjk' : 'font-body'}`}
                />
              </div>
              <div>
                <label className={`text-white/40 text-xs tracking-widest uppercase block mb-3 ${isCN ? 'font-cjk' : 'font-mono'}`}>
                  {t('contact.messageLabel')}
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder={t('contact.messagePlaceholder')}
                  className={`w-full bg-transparent border-b border-white/20 text-white text-lg py-3 focus:outline-none focus:border-white/60 transition-colors resize-none placeholder:text-white/15 ${isCN ? 'font-cjk' : 'font-body'}`}
                />
              </div>
              <button
                type="submit"
                disabled={submitted}
                className={`group flex items-center gap-3 px-10 py-4 bg-white text-[#0A0A0A] font-bold text-sm tracking-wide hover:bg-white/90 transition-all duration-300 disabled:opacity-50 ${isCN ? 'font-cjk' : ''}`}
              >
                {submitted ? (isCN ? '已發送！' : 'Sent!') : t('contact.submit')}
                <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}