'use client';
import { useEffect, useRef } from 'react';

type Props = { title: string; closeLabel: string; onClose: () => void; children: React.ReactNode };

export function Modal({ title, closeLabel, onClose, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      className="m-auto w-[min(420px,100%-32px)] rounded-xl border border-line bg-paper text-ink backdrop:bg-black/60"
    >
      <div className="p-6">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold">{title}</h2>
          <button type="button" onClick={() => ref.current?.close()} aria-label={closeLabel} className="size-8 rounded-md border border-line">✕</button>
        </div>
        {children}
      </div>
    </dialog>
  );
}