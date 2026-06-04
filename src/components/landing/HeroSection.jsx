import React from 'react';
import { useLang } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const HERO_IMG = 'https://media.base44.com/images/public/6a1fc04c407947a31d9f09c7/73ddd35d8_generated_3d9cf00d.png';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8 } },
};

export default function HeroSection() {
  const { t, lang } = useLang();
  const isCN = lang === 'zh';

  return (
    <section id="hero" className="relative min-h-screen w-full overflow-hidden bg-[#1a0b2e]">
      {/* Deep purple radial glow backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#5b2a9e_0%,_#2d1356_45%,_#0d0418_100%)]" />

      {/* Background image with subtle scale-in */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src={HERO_IMG}
          alt="Cinematic hero visual of a powerful black panther"
          className="w-full h-full object-cover opacity-80 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#3a1a6e]/30 via-transparent to-[#0d0418]/85" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_#160826/60_100%)]" />
      </motion.div>

      {/* Content overlay */}
      <motion.div
        className="relative z-10 min-h-screen flex flex-col justify-between px-6 md:px-12 max-w-[1440px] mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Top info bar */}
        <motion.div variants={fadeIn} className="pt-20 md:pt-24 flex justify-between items-start gap-4">
          <div className={`text-white/60 text-xs md:text-sm ${isCN ? 'font-cjk' : 'font-body'}`}>
            <p>{t('hero.location')}</p>
            <p>{t('hero.subtitle')}</p>
            <p className="font-bold text-white mt-1">{t('hero.company')}</p>
            <p className="text-white/40">{t('hero.ltd')}</p>
          </div>
          <div className={`text-right text-white/60 text-xs md:text-sm ${isCN ? 'font-cjk' : 'font-body'}`}>
            <p>{t('hero.year')}</p>
            <p>{t('hero.founded')}</p>
          </div>
        </motion.div>

        {/* Center title */}
        <div className="flex-1 flex flex-col items-center justify-center py-12 -mt-6 md:-mt-12">
          <motion.div variants={fadeUp} className="text-center">
            <motion.p
              className="text-white/40 text-xs tracking-[0.3em] uppercase mb-4 font-mono"
              variants={fadeIn}
            >
              ©2026
            </motion.p>
            <h1 className="font-heading font-black text-white text-5xl sm:text-6xl md:text-8xl lg:text-[10rem] tracking-[-0.04em] leading-[0.9]">
              TRIO LAB®
            </h1>
          </motion.div>

          {/* Taglines — staggered */}
          <motion.div
            variants={containerVariants}
            className={`flex flex-wrap justify-center gap-6 md:gap-12 mt-8 text-white/50 text-xs md:text-sm ${isCN ? 'font-cjk tracking-wider' : 'font-body tracking-wide'}`}
          >
            {[t('hero.tagline1'), t('hero.tagline2'), t('hero.tagline3')].map((tag, i) => (
              <motion.span key={i} variants={fadeIn}>
                {tag}
              </motion.span>
            ))}
          </motion.div>
        </div>

        {/* Bottom description */}
        <motion.div
          variants={fadeUp}
          className="pb-10 md:pb-12 flex flex-col md:flex-row justify-between md:items-end gap-6"
        >
          <div className={`max-w-xl ${isCN ? 'font-cjk' : 'font-body'}`}>
            <p className="text-white/90 text-lg md:text-2xl font-bold leading-relaxed">
              {t('hero.desc1')}
            </p>
            <p className="text-white/90 text-lg md:text-2xl font-bold leading-relaxed mt-2">
              {t('hero.desc2')}
            </p>
          </div>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03 }}
            className={`shrink-0 text-center px-8 py-3 bg-brand hover:bg-brand/90 text-white text-sm font-medium tracking-wide transition-colors duration-300 ${isCN ? 'font-cjk' : ''}`}
          >
            {t('hero.cta')}
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-5 h-5 text-white/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}