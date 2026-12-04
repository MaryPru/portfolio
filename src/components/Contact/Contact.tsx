import React from 'react';
import { ContactWrapper } from './Contact.styled';
import { useScrollReveal } from '@hooks/useScrollReveal';
import { useLanguage } from '@hooks/useLanguage';
import { t } from '../../translations';
import Icon from '../Icon/Icon';

const Contact: React.FC = () => {
  const headRef = useScrollReveal();
  const linksRef = useScrollReveal();
  const { lang } = useLanguage();
  const tr = t[lang].contact;

  return (
    <ContactWrapper id="contact">
      <div className="container">
        <div className="head reveal" ref={headRef}>
          <div className="s-label">{tr.label}</div>
          <h2 className="s-title">{tr.title}</h2>
          <p className="s-sub">{tr.sub}</p>
        </div>

        <div className="links reveal" ref={linksRef}>
          {tr.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="link-card"
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            >
              <span className="link-icon"><Icon name={link.icon} /></span>
              <div className="link-info">
                <div className="link-label">{link.label}</div>
                <div className="link-value">{link.value}</div>
              </div>
              <span className="link-arrow"><Icon name="arrowRight" /></span>
            </a>
          ))}
        </div>
      </div>
    </ContactWrapper>
  );
};

export default Contact;
