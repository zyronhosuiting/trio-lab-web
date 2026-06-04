import React from 'react';
import { useLang } from '@/lib/i18n';

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="bg-[#0A0A0A] border-t border-white/10 py-8 px-6 md:px-12">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="text-white font-heading font-black text-sm tracking-tight">
          TRIO LAB®
        </span>
        <p className="text-white/30 text-xs font-mono">
          {t('footer.copyright')}
        </p>
      </div>
    </footer>
  );
}