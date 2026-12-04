import React, { useState, useEffect } from 'react';
import { NavWrapper } from './Nav.styled';
import { useLanguage, setLang } from '@hooks/useLanguage';
import { t } from '../../translations';

const Nav: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const { lang } = useLanguage();
  const tr = t[lang].nav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <NavWrapper $scrolled={scrolled}>
      <div className="inner">
        <a href="#hero" className="logo">
          <span className="logo-mp">MaryPru</span>
          <span className="logo-dot">.</span>
        </a>

        <nav className="links">
          {(['about', 'skills', 'experience', 'projects', 'contact'] as const).map(id => (
            <a key={id} href={`#${id}`} className="link">{tr[id]}</a>
          ))}
        </nav>

        <div className="lang-switcher">
          <button
            className={lang === 'en' ? 'active' : ''}
            onClick={() => setLang('en')}
          >EN</button>
          <span className="sep">|</span>
          <button
            className={lang === 'ru' ? 'active' : ''}
            onClick={() => setLang('ru')}
          >RU</button>
        </div>
      </div>
    </NavWrapper>
  );
};

export default Nav;
