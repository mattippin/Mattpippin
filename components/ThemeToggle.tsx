'use client';

import { useEffect } from 'react';

function preferredTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  const saved = window.localStorage.getItem('mossbark-theme');
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function ThemeToggle() {
  useEffect(() => {
    document.documentElement.dataset.theme = preferredTheme();
  }, []);

  function toggleTheme() {
    const current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    const next = current === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem('mossbark-theme', next);
  }

  return (
    <button className="icon-button" type="button" onClick={toggleTheme} aria-label="Toggle color theme">
      <span aria-hidden="true">◐</span>
    </button>
  );
}
