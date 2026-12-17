'use client';
import { useTranslations } from 'next-intl';
import { Dropdown } from '@/core/ui/Dropdown';
import { ChevronIcon } from '@/core/ui/icons';

const services = ['custom', 'ready', 'subscriptions', 'payments', 'accounts', 'review'] as const;

export function ServicesMenu() {
  const t = useTranslations('services');

  return (
    <Dropdown
      className="nav:relative"
      trigger={<>{t('label')} <ChevronIcon /></>}
      triggerClassName="flex items-center gap-1 aria-expanded:text-brand"
      panelClassName="mt-3 max-h-[70vh] !overflow-y-auto nav:absolute nav:start-0 nav:top-full nav:w-[380px]"
    >
      <p className="flex justify-between border-b border-line px-4 py-3 text-xs text-muted"><span>{t('heading')}</span><span>06</span></p>
      <ul className="py-1">
        {services.map((key, index) => (
          <li key={key}>
            <a href="#services" className="flex gap-3 px-4 py-2 hover:bg-brand/10">
              <span className="text-xs text-muted">0{index + 1}</span>
              <span>
                <b className="block text-sm">{t(`${key}.title`)}</b>
                <small className="text-muted">{t(`${key}.text`)}</small>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <a href="#services" className="block border-t border-line px-4 py-3 font-semibold">{t('all')}</a>
      <a href="#systems" className="block border-t border-line bg-brand/10 px-4 py-3">
        <small className="block text-brand">{t('readyLabel')}</small>
        <b className="block">{t('system')}</b>
        <small className="text-brand">{t('open')}</small>
      </a>
    </Dropdown>
  );
}