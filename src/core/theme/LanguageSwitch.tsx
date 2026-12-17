'use client';
import { useLocale } from 'next-intl';
import { languages } from '@/core/i18n/languages';
import { Link, usePathname } from '@/core/i18n/navigation';
import { Dropdown } from '@/core/ui/Dropdown';

const button = 'flex h-10 items-center justify-center gap-1 rounded-md border border-line px-3 text-sm font-semibold';

export function LanguageSwitch() {
  const locale = useLocale();
  const pathname = usePathname();
  const current = languages.find((language) => language.code === locale);
  const others = languages.filter((language) => language.code !== locale);

  if (others.length === 0) return null;

  if (languages.length === 2) {
    const [other] = others;
    return (
      <Link href={pathname} locale={other.code} lang={other.code} className={button}>
        {other.name}
      </Link>
    );
  }

  return (
    <Dropdown
      trigger={<>{current?.name} <span aria-hidden>⌄</span></>}
      triggerClassName={button}
      panelClassName="absolute end-0 top-full mt-2 w-44"
    >
      {languages.map((language) => (
        <Link
          key={language.code}
          href={pathname}
          locale={language.code}
          lang={language.code}
          aria-current={language.code === locale || undefined}
          className="block px-4 py-2.5 text-sm hover:bg-brand/10 aria-[current]:font-bold"
        >
          {language.name}
        </Link>
      ))}
    </Dropdown>
  );
}