import React from 'react';
import { AboutWrapper } from './About.styled';
import { useScrollReveal } from '@hooks/useScrollReveal';
import { useLanguage } from '@hooks/useLanguage';
import { t } from '../../translations';
import { YEARS_OF_EXPERIENCE } from '../../career';

const About: React.FC = () => {
  const headRef = useScrollReveal();
  const textRef = useScrollReveal();
  const statsRef = useScrollReveal();
  const { lang } = useLanguage();
  const tr = t[lang].about;

  return (
    <AboutWrapper id="about">
      <div className="container">
        <div className="head reveal" ref={headRef}>
          <div className="s-label">{tr.label}</div>
          <h2 className="s-title">{tr.title}</h2>
        </div>

        <div className="body reveal" ref={textRef}>
          <div className="text-col">
            <p dangerouslySetInnerHTML={{ __html: tr.text1 }} />
            <p dangerouslySetInnerHTML={{ __html: tr.text2 }} />
          </div>
          <div className="deco-col">
            <div className="code-block">
              <div className="cb-line"><span className="kw">const</span> marina = {'{'}</div>
              <div className="cb-line ml"><span className="key">passion</span>: <span className="str">"animation"</span>,</div>
              <div className="cb-line ml"><span className="key">stack</span>: [<span className="str">"Next.js"</span>, <span className="str">"Vue 3"</span>],</div>
              <div className="cb-line ml"><span className="key">tools</span>: [<span className="str">"GSAP"</span>, <span className="str">"WebGL"</span>],</div>
              <div className="cb-line ml"><span className="key">years</span>: <span className="num">{YEARS_OF_EXPERIENCE}</span>,</div>
              <div className="cb-line">{'}'}</div>
            </div>
          </div>
        </div>

        <div className="highlights reveal" ref={statsRef}>
          {tr.highlights.map(h => (
            <div className="hl-item" key={h.label}>
              <div className="hl-value">{h.value}</div>
              <div className="hl-label">{h.label}</div>
            </div>
          ))}
        </div>
      </div>
    </AboutWrapper>
  );
};

export default About;
