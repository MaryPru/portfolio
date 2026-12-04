import React from 'react';
import { HeroWrapper } from './Hero.styled';
import { useLanguage } from '@hooks/useLanguage';
import { t } from '../../translations';

const Hero: React.FC = () => {
  const { lang } = useLanguage();
  const tr = t[lang].hero;

  return (
    <HeroWrapper id="hero">
      <div className="bg-orbs">
        <div className="orb orb1" />
        <div className="orb orb2" />
        <div className="orb orb3" />
      </div>

      <div className="content">
        <div className="text-col">
          <div className="greeting">{tr.greeting}</div>
          <h1 className="name">{tr.name}</h1>
          <div className="title-line">
            <span className="bracket">{'<'}</span>
            <span className="title">{tr.title}</span>
            <span className="bracket">{' />'}</span>
          </div>
          <p
            className="desc"
            dangerouslySetInnerHTML={{ __html: tr.desc }}
          />
          <div className="actions">
            <a href="#projects" className="btn-primary">{tr.cta}</a>
            <a
              href={`${import.meta.env.BASE_URL}${lang === 'ru' ? 'CV_Marina_Prudyus_RU.pdf' : 'CV_Marina_Prudyus.pdf'}`}
              download
              className="btn-download"
            >
              ↓ {tr.downloadCV}
            </a>
          </div>
        </div>

        <div className="photo-col">
          <div className="photo-frame">
            <img src={`${import.meta.env.BASE_URL}photo.png`} alt="Marina Prudyus" className="photo" />
          </div>
        </div>
      </div>
    </HeroWrapper>
  );
};

export default Hero;
