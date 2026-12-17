'use client';
import { useLayoutEffect, useRef } from 'react';
import { useServerInsertedHTML } from 'next/navigation';
import { themeScript } from './theme';

export function ThemeScript() {
  const inserted = useRef(false);

  // Server HTML only, so React never renders a <script> on the client.
  useServerInsertedHTML(() => {
    if (inserted.current) return null;
    inserted.current = true;
    return <script dangerouslySetInnerHTML={{ __html: themeScript }} />;
  });

  // Re-apply the saved theme if the layout remounts (e.g. switching language).
  useLayoutEffect(() => {
    try {
      document.documentElement.dataset.theme = localStorage.getItem('theme') || 'light';
    } catch {}
  }, []);

  return null;
}