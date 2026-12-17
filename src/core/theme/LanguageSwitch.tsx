'use client';
import { useLocale } from 'next-intl';
import { languages } from '@/core/i18n/languages';
import { Link, usePathname } from '@/core/i18n/navigation';
import { Dropdown } from '@/core/ui/Dropdown';
import { CheckIcon, ChevronIcon, GlobeIcon } from '@/core/ui/icons';

const button = 'flex h-10 items-center justify-center gap-2 rounded-md border border-line px-3 text-sm font-semibold';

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
        <GlobeIcon />
        {other.name}
      </Link>
    );
  }

  return (
    <Dropdown
      trigger={<><GlobeIcon />{current?.name}<ChevronIcon /></>}
      triggerClassName={button}
      panelClassName="absolute end-0 top-full mt-2 w-52 p-1.5"
    >
      {languages.map((language) => (
        <Link
          key={language.code}
          href={pathname}
          locale={language.code}
          lang={language.code}
          aria-current={language.code === locale || undefined}
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-brand/10 aria-[current]:bg-brand/10 aria-[current]:font-bold"
        >
          <span className="grid size-7 place-items-center rounded-md border border-line text-[11px] uppercase text-muted">{language.code}</span>
          <span className="flex-1">{language.name}</span>
          {language.code === locale && <CheckIcon />}
        </Link>
      ))}
    </Dropdown>
  );
}