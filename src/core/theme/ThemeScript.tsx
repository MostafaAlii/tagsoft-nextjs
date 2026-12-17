'use client';
import { useLayoutEffect, useRef } from 'react';
import { useServerInsertedHTML } from 'next/navigation';
import { applyTheme, getThemeScript, type Theme } from './theme';

export function ThemeScript({ defaultTheme }: { defaultTheme: Theme }) {
  const inserted = useRef(false);

  // Server HTML only, so React never renders a <script> on the client.
  useServerInsertedHTML(() => {
    if (inserted.current) return null;
    inserted.current = true;
    return <script dangerouslySetInnerHTML={{ __html: getThemeScript(defaultTheme) }} />;
  });

  // Re-apply the theme if the layout remounts (e.g. switching language).
  useLayoutEffect(() => applyTheme(defaultTheme), [defaultTheme]);

  return null;
}