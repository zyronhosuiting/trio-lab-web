import React from 'react';
import { useLang } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const projectImages = [
  'https://media.base44.com/images/public/6a1fc04c407947a31d9f09c7/40d32a701_generated_881b200e.png',
  'https://media.base44.com/images/public/6a1fc04c407947a31d9f09c7/838d7fa8e_generated_ef852527.png',
  'https://media.base44.com/images/public/6a1fc04c407947a31d9f09c7/3f8d03194_generated_e4dc5c78.png',
  'https://media.base44.com/images/public/6a1fc04c407947a31d9f09c7/8b7903624_generated_74fa93b1.png',
  'https://media.base44.com/images/public/6a1fc04c407947a31d9f09c7/40d32a701_generated_881b200e.png',
  'https://media.base44.com/images/public/6a1fc04c407947a31d9f09c7/838d7fa8e_generated_ef852527.png',
];

export default function ProjectsSection() {
  const { t, lang } = useLang();
  const isCN = lang === 'zh';
  const items = t('projects.items');

  return (
    <section id="projects" className="bg-[#0A0A0A] py-24 md:py-40 px-6 md:px-12">
      <div className="max-w-[1440px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-white/30 text-sm font-mono tracking-widest uppercase mb-12">
            // {t('projects.prefix')}
          </p>
          <h2 className={`text-white text-2xl md:text-4xl lg:text-5xl font-bold leading-[1.3] tracking-tight max-w-4xl ${isCN ? 'font-cjk' : 'font-heading'}`}>
            {t('projects.title')}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-20">
          {Array.isArray(items) && items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden bg-[#1a1a1a] aspect-square">
                <img
                  src={projectImages[idx]}
                  alt={item.name}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowUpRight className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="mt-4">
                <h3 className={`text-white text-lg font-bold tracking-tight ${isCN ? 'font-cjk' : 'font-heading'}`}>
                  {item.name}
                </h3>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-white/30 font-mono text-xs">//</span>
                  <p className={`text-white/50 text-sm ${isCN ? 'font-cjk' : 'font-body'}`}>
                    {item.desc}
                  </p>
                </div>
                <p className="text-white/20 font-mono text-xs mt-2">[ {item.year} ]</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}