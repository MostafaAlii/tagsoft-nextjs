'use client';
import { useLocale } from 'next-intl';
import { Link, usePathname } from '@/core/i18n/navigation';

export function LanguageSwitch() {
  const other = useLocale() === 'ar' ? 'en' : 'ar';
  return (
    <Link href={usePathname()} locale={other} className="grid size-10 place-items-center rounded-md border border-line text-xs font-semibold">
      {other.toUpperCase()}
    </Link>
  );
}