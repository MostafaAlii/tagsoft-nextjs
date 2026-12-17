const base = { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

// Rotates when the parent button has aria-expanded="true".
export const ChevronIcon = () => (
  <svg {...base} width={14} height={14} className="transition-transform duration-200 [[aria-expanded=true]_&]:rotate-180 motion-reduce:transition-none"><path d="m6 9 6 6 6-6" /></svg>
);

export const GlobeIcon = () => (
  <svg {...base}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9S14.5 18.5 12 21c-2.5-2.5-3.8-5.5-3.8-9S9.500 5.500 12 3Z" /></svg>
);

export const CheckIcon = () => (
  <svg {...base}><path d="m5 12 5 5L20 7" /></svg>
);