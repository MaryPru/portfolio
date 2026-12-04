import styled, { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  * { box-sizing: border-box; }

  body {
    font-family: 'Inter', sans-serif;
    background: ${({ theme }) => theme.bg};
    color: ${({ theme }) => theme.text};
    margin: 0;
    -webkit-font-smoothing: antialiased;
  }

  ::selection {
    background: rgba(244,63,94,0.25);
    color: ${({ theme }) => theme.text};
  }

  /* WebGL background is running: drop the CSS orbs, let the canvas show through */
  #hero .bg-orbs {
    transition: opacity 1s ease;
  }

  html.webgl-on #hero .bg-orbs {
    opacity: 0;
  }

  html.webgl-on #skills,
  html.webgl-on #projects {
    background: rgba(19, 10, 14, 0.45);
  }

  /* On phones the cards span the full width and would hide the 3D object:
     let it show through a little. */
  @media (max-width: 768px) {
    html.webgl-on #about .code-block,
    html.webgl-on #about .highlights,
    html.webgl-on #skills .sg,
    html.webgl-on #experience .card,
    html.webgl-on #projects .pc,
    html.webgl-on #contact .link-card {
      background: rgba(26, 13, 18, 0.78);
    }
  }

  .reveal {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.7s ease, transform 0.7s ease;

    &.visible {
      opacity: 1;
      transform: none;
    }
  }
`;

export const AppWrapper = styled.div`
  position: relative;
  z-index: 1;
`;

export const Footer = styled.footer`
  padding: 2.5rem 2rem;
  text-align: center;
  border-top: 1px solid ${({ theme }) => theme.border};
  font-size: 0.85rem;
  color: ${({ theme }) => theme.textMuted};

  span {
    color: ${({ theme }) => theme.rose};
  }
`;
