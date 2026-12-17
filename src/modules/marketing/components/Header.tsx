'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { navItems } from '@/content/home';
import { LanguageSwitch } from '@/core/theme/LanguageSwitch';
import { ThemeToggle } from '@/core/theme/ThemeToggle';
import { Button } from '@/core/ui/Button';
import { AuthMenu } from '@/modules/account';
import { ServicesMenu } from './ServicesMenu';

export function Header() {
  const t = useTranslations('nav');
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-paper">
      <div className="wrap flex h-[76px] items-center justify-between">
        <a href="#company" className="flex items-center gap-2 text-xl font-semibold leading-tight" dir="ltr">
          <span>tagsoft<small className="block text-[8px] tracking-widest text-muted">SOFTWARE HOUSE</small></span>
          <i aria-hidden className="grid size-6 place-items-center border-[1.5px] border-current before:h-[5px] before:w-3.5 before:bg-brand" />
        </a>
        <nav className={`gap-7 text-sm max-nav:absolute max-nav:inset-x-0 max-nav:top-full max-nav:flex-col max-nav:gap-4 max-nav:border-b max-nav:border-line max-nav:bg-paper max-nav:p-5 nav:flex ${open ? 'flex' : 'hidden'}`}>
          {navItems.map((key) =>
            key === 'services' ? (
              <ServicesMenu key={key} />
            ) : (
              <a key={key} href={`#${key}`} onClick={() => setOpen(false)} className={key === 'company' ? 'border-b-2 border-brand font-semibold max-nav:border-0' : ''}>
                {t(key)}
              </a>
            ),
          )}
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" className="size-10 rounded-md border border-line nav:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={t('menu')}>☰</button>
          <LanguageSwitch />
          <ThemeToggle label={t('theme')} />
          <AuthMenu />
          <Button href="#contact" className="max-nav:hidden">{t('contact')}</Button>
        </div>
      </div>
    </header>
  );
}