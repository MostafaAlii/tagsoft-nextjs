'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { signIn, signOut, useSession } from '@/core/auth/session';
import { Dropdown } from '@/core/ui/Dropdown';
import { Modal } from '@/core/ui/Modal';

const icon = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>
);
const button = 'flex h-10 items-center gap-2 rounded-md border border-brand/40 px-3 text-sm font-semibold hover:bg-brand/10';
const item = 'block w-full px-4 py-2.5 text-start text-sm hover:bg-brand/10';
const input = 'mt-1 h-11 w-full rounded-md border border-line bg-transparent px-3';

export function AuthMenu() {
  const t = useTranslations('auth');
  const email = useSession();
  const [open, setOpen] = useState(false);

  if (email) {
    return (
      <Dropdown label={t('account')} trigger={icon} triggerClassName={button} panelClassName="absolute end-0 top-full mt-2 w-56">
        <p className="truncate border-b border-line px-4 py-3 text-xs text-muted" dir="ltr">{email}</p>
        <a href="#profile" className={item}>{t('profile')}</a>
        <a href="#dashboard" className={item}>{t('dashboard')}</a>
        <button type="button" onClick={signOut} className={`${item} border-t border-line`}>{t('logout')}</button>
      </Dropdown>
    );
  }

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    signIn(String(new FormData(e.currentTarget).get('email')));
    setOpen(false);
  };

  return (
    <>
      <button type="button" className={button} onClick={() => setOpen(true)} aria-label={t('login')}>
        {icon}<span className="max-sm:hidden">{t('login')}</span>
      </button>
      {open && (
        <Modal title={t('login')} closeLabel={t('close')} onClose={() => setOpen(false)}>
          <form onSubmit={submit} className="grid gap-4 text-sm">
            <label>{t('email')}<input name="email" type="email" autoComplete="email" required dir="ltr" className={input} /></label>
            <label>{t('password')}<input name="password" type="password" autoComplete="current-password" required dir="ltr" className={input} /></label>
            <button type="submit" className="h-11 rounded-md bg-brand font-semibold text-white">{t('submit')}</button>
          </form>
        </Modal>
      )}
    </>
  );
}