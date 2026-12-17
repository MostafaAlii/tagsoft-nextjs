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
      {open && (
        <div
          id={id}
          className={`z-20 overflow-hidden rounded-lg border border-line bg-paper text-ink shadow-xl ${panelClassName}`}
          onClick={(e) => (e.target as HTMLElement).closest('a,button') && setOpen(false)}
        >
          {children}
        </div>
      )}
    </div>
  );
}