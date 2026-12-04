import React, { useEffect, useRef } from 'react';
import { SkillsWrapper } from './Skills.styled';
import { useScrollReveal } from '@hooks/useScrollReveal';
import { useLanguage } from '@hooks/useLanguage';
import { t } from '../../translations';

const Skills: React.FC = () => {
  const headRef = useScrollReveal();
  const gridRef = useRef<HTMLDivElement>(null);
  const { lang } = useLanguage();
  const tr = t[lang].skills;

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const groups = Array.from(grid.querySelectorAll<HTMLElement>('.sg'));
    groups.forEach(el => el.classList.remove('visible'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = groups.indexOf(entry.target as HTMLElement);
            setTimeout(() => entry.target.classList.add('visible'), idx * 100);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -40px 0px' }
    );

    groups.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [lang]);

  return (
    <SkillsWrapper id="skills">
      <div className="container">
        <div className="head reveal" ref={headRef}>
          <div className="s-label">{tr.label}</div>
          <h2 className="s-title">{tr.title}</h2>
          <p className="s-sub">{tr.sub}</p>
        </div>

        <div className="grid" ref={gridRef}>
          {tr.groups.map((group) => (
            <div className="sg" key={group.label}>
              <div className="sg-label">{group.label}</div>
              <div className="tags">
                {group.tags.map((tag) => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SkillsWrapper>
  );
};

export default Skills;
