'use client';
import { toggleTheme } from './theme';

export function ThemeToggle({ label }: { label: string }) {
  return (
    <button type="button" onClick={toggleTheme} aria-label={label} className="grid size-10 place-items-center rounded-md border border-line">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg>
    </button>
  );
}