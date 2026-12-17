'use client';
import { useEffect, useId, useRef, useState } from 'react';

type Props = {
  trigger: React.ReactNode;
  children: React.ReactNode;
  label?: string;
  className?: string;
  triggerClassName?: string;
  panelClassName?: string;
};

export function Dropdown({ trigger, children, label, className = 'relative', triggerClassName = '', panelClassName = '' }: Props) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={root} className={className}>
      <button type="button" className={triggerClassName} onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={id} aria-label={label}>
        {trigger}
      </button>
      {/* Always mounted so it can animate both in and out; `hidden` removes it from layout and focus. */}
      <div
        id={id}
        className={`z-20 overflow-hidden rounded-xl border border-line bg-paper text-ink shadow-xl transition-[opacity,translate,scale,display] transition-discrete duration-200 ease-out motion-reduce:transition-none ${
          open ? 'block translate-y-0 scale-100 opacity-100 starting:-translate-y-2 starting:scale-95 starting:opacity-0' : 'hidden -translate-y-2 scale-95 opacity-0'
        } ${panelClassName}`}
        onClick={(e) => (e.target as HTMLElement).closest('a,button') && setOpen(false)}
      >
        {children}
      </div>
    </div>
  );
}