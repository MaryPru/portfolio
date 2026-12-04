import React from 'react';
import { GlobalStyle, AppWrapper, Footer } from './App.styled';
import Nav from '@components/Nav/Nav';
import Hero from '@components/Hero/Hero';
import About from '@components/About/About';
import Skills from '@components/Skills/Skills';
import Experience from '@components/Experience/Experience';
import Projects from '@components/Projects/Projects';
import Contact from '@components/Contact/Contact';
import WebGLBackground from '@components/WebGLBackground/WebGLBackground';
import { useLanguage } from '@hooks/useLanguage';
import { t } from './translations';

const App: React.FC = () => {
  const { lang } = useLanguage();
  const tr = t[lang].footer;

  return (
    <>
      <GlobalStyle />
      <WebGLBackground />
      <AppWrapper>
        <Nav />
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
        <Footer>
          <p>{tr.copy}</p>
        </Footer>
      </AppWrapper>
    </>
  );
};

export default App;
