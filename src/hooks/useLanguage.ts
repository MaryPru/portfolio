import { useState, useEffect } from 'react';

export type Lang = 'en' | 'ru';
type Listener = () => void;

const getInitial = (): Lang => {
  const saved = localStorage.getItem('marina-lang');
  if (saved === 'en' || saved === 'ru') return saved;
  return navigator.language.startsWith('ru') ? 'ru' : 'en';
};

let current: Lang = getInitial();
const listeners = new Set<Listener>();

export const setLang = (lang: Lang) => {
  current = lang;
  localStorage.setItem('marina-lang', lang);
  listeners.forEach(fn => fn());
};

export const useLanguage = () => {
  const [, rerender] = useState(0);

  useEffect(() => {
    const fn = () => rerender(n => n + 1);
    listeners.add(fn);
    return () => { listeners.delete(fn); };
  }, []);

  return { lang: current, setLang };
};
