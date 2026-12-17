import { useTranslations } from 'next-intl';
import { invoice } from '@/content/home';
import { Button } from '@/core/ui/Button';

export function Hero() {
  const t = useTranslations('hero');
  const i = useTranslations('invoice');
  const stats = [
    ['Stack', 'Laravel · React · Next'],
    ['Language', t('language')],
    ['Ownership', t('ownership')],
    ['Support', t('support')],
  ];

  return (
    <section id="company" className="bg-night pt-10 text-night-text">
      <div className="wrap grid items-center gap-8 min-[900px]:grid-cols-[1.15fr_1fr] min-[900px]:gap-16">
        <div>
          <p className="mb-4 flex gap-2.5 text-xs text-night-muted"><b className="bg-panel px-2 text-night-text">{t('badge')}</b><span dir="ltr">TAGSOFT / CAIRO</span></p>
          <h1 className="text-[clamp(36px,5vw,62px)] font-semibold leading-[1.22]">{t('title1')}<br />{t('title2')}<br />{t.rich('title3', { em: (c) => <em className="not-italic text-accent">{c}</em> })}</h1>
          <p className="mt-4 mb-6 max-w-[54ch] text-night-muted">{t('body')}</p>
          <div className="flex flex-wrap gap-2">
            <Button href="#contact" variant="light">{t('contact')}</Button>
            <Button href="#systems" variant="outline">{t('systems')} <span className="ms-2.5 ltr:inline-block ltr:-scale-x-100">←</span></Button>
          </div>
          <p className="mt-2.5 text-xs text-night-muted">{t('note')}</p>
        </div>

        <div>
          <div className="my-2 flex justify-between"><span className="rounded-full border border-night-line px-2.5 py-0.5 text-[11px]">REACT</span><span className="rounded-full border border-night-line px-2.5 py-0.5 text-[11px]">LARAVEL API</span></div>
          <div className="grid gap-3.5 rounded-lg border border-night-line bg-panel p-4 text-[13px]">
            <div className="flex items-center justify-between gap-3"><small className="text-night-muted" dir="ltr">SYS 01 ○○○</small><small className="text-night-muted">{i('demo')}</small></div>
            <div className="flex items-center justify-between gap-3">
              <p><small className="text-night-muted">{i('title')}</small><br /><strong className="text-xl tabular-nums" dir="ltr">{invoice.number}</strong></p>
              <span className="rounded border border-night-line px-2 py-0.5 text-xs">{i('status')}</span>
            </div>
            <table className="w-full [&_td]:border-b [&_td]:border-night-line [&_td]:py-1.5 [&_td]:text-start [&_td:last-child]:text-end [&_th]:border-b [&_th]:border-night-line [&_th]:py-1.5 [&_th]:text-start [&_th]:text-xs [&_th]:font-normal [&_th]:text-night-muted [&_th:last-child]:text-end">
              <thead><tr><th>{i('item')}</th><th>{i('qty')}</th><th>{i('amount')}</th></tr></thead>
              <tbody>
                {invoice.lines.map((l) => (
                  <tr key={l.key}><td>{i(l.key)}</td><td>{l.qty}</td><td>{l.amount}</td></tr>
                ))}
              </tbody>
            </table>
            <div className="flex items-center justify-between gap-3"><span>{i('total')}</span><strong className="text-xl tabular-nums">{invoice.total}</strong></div>
            <small className="text-night-muted">{i('modules')}</small>
            <ul className="flex flex-wrap gap-1.5">
              {invoice.modules.map((m) => (
                <li key={m.key} className={`rounded border border-night-line px-2 py-0.5 text-xs ${m.locked ? 'opacity-55' : ''}`}>{m.locked ? '🔒' : '●'} {i(m.key)}</li>
              ))}
            </ul>
            <div className="flex items-center justify-between gap-3"><small className="text-night-muted">{i('check')}</small><small className="text-night-muted">{i('server')}</small></div>
          </div>
          <div className="my-2 flex justify-end"><span className="rounded-full border border-night-line px-2.5 py-0.5 text-[11px]">{i('rtl')}</span></div>
        </div>
      </div>

      <dl className="wrap mt-10 grid grid-cols-2 border-t border-night-line min-[900px]:grid-cols-4">
        {stats.map(([label, value]) => (
          <div key={label} className="border-s border-night-line px-3 pt-3.5 pb-5 first:border-0"><dt className="text-[11px] uppercase text-night-muted">{label}</dt><dd className="text-sm font-semibold">{value}</dd></div>
        ))}
      </dl>
    </section>
  );
}