import styled from 'styled-components';

export const NavWrapper = styled.header<{ $scrolled: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  transition: background 0.3s, box-shadow 0.3s;
  background: ${({ $scrolled }) =>
    $scrolled ? 'rgba(10,6,8,0.92)' : 'transparent'};
  backdrop-filter: ${({ $scrolled }) => ($scrolled ? 'blur(12px)' : 'none')};
  box-shadow: ${({ $scrolled }) =>
    $scrolled ? '0 1px 0 rgba(244,63,94,0.12)' : 'none'};

  .inner {
    max-width: 1100px;
    margin: 0 auto;
    padding: 0 2rem;
    height: 64px;

    @media (max-width: 480px) {
      padding: 0 1.25rem;
    }
    display: flex;
    align-items: center;
    gap: 2rem;
  }

  .logo {
    text-decoration: none;
    font-family: 'JetBrains Mono', monospace;
    font-size: 1.25rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    display: flex;
    align-items: center;
    gap: 2px;
  }

  .logo-mp {
    background: ${({ theme }) => theme.gradient};
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .logo-dot {
    color: ${({ theme }) => theme.amber};
  }

  .links {
    display: flex;
    gap: 1.75rem;
    margin-left: auto;
  }

  .link {
    text-decoration: none;
    color: ${({ theme }) => theme.textMuted};
    font-size: 0.875rem;
    font-weight: 500;
    transition: color 0.2s;

    &:hover {
      color: ${({ theme }) => theme.rose};
    }
  }

  .lang-switcher {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    margin-left: 1.5rem;

    button {
      background: none;
      border: none;
      cursor: pointer;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.75rem;
      font-weight: 600;
      color: ${({ theme }) => theme.textMuted};
      padding: 0.2rem 0.3rem;
      transition: color 0.2s;
      letter-spacing: 0.05em;

      &.active {
        color: ${({ theme }) => theme.rose};
      }

      &:hover {
        color: ${({ theme }) => theme.text};
      }
    }

    .sep {
      color: ${({ theme }) => theme.border};
      font-size: 0.75rem;
    }
  }

  @media (max-width: 700px) {
    .links {
      display: none;
    }
  }
`;
