import styled from 'styled-components';

export const AboutWrapper = styled.section`
  padding: 7rem 2rem;

  @media (max-width: 480px) {
    padding-left: 1.25rem;
    padding-right: 1.25rem;
  }

  .container {
    max-width: 1100px;
    margin: 0 auto;
  }

  .head {
    margin-bottom: 4rem;
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.7s ease, transform 0.7s ease;

    &.visible {
      opacity: 1;
      transform: none;
    }
  }

  .s-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.85rem;
    color: ${({ theme }) => theme.rose};
    letter-spacing: 0.1em;
    margin-bottom: 0.75rem;
  }

  .s-title {
    font-size: clamp(2rem, 4vw, 3rem);
    overflow-wrap: break-word;

    @media (max-width: 480px) {
      font-size: 1.6rem;
    }

    font-weight: 800;
    color: ${({ theme }) => theme.text};
    letter-spacing: -0.02em;
  }

  .body {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: start;
    margin-bottom: 4rem;
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s;

    &.visible {
      opacity: 1;
      transform: none;
    }

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
      gap: 2rem;
    }
  }

  .text-col {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;

    p {
      font-size: 1.05rem;
      line-height: 1.8;
      color: ${({ theme }) => theme.textMuted};

      strong {
        color: ${({ theme }) => theme.text};
        font-weight: 600;
      }
    }
  }

  .deco-col {
    display: flex;
    align-items: flex-start;
    justify-content: center;
  }

  .code-block {
    background: ${({ theme }) => theme.card};
    border: 1px solid ${({ theme }) => theme.border};
    border-radius: 10px;
    padding: 1.5rem 1.75rem;
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.875rem;
    line-height: 1.9;
    width: 100%;
    overflow-x: auto;

    @media (max-width: 480px) {
      padding: 1.25rem 1rem;
      font-size: 0.8rem;

      .ml { padding-left: 1rem; }
    }

    .cb-line {
      display: block;
    }

    .ml {
      padding-left: 1.5rem;
    }

    .kw { color: ${({ theme }) => theme.rose}; }
    .key { color: ${({ theme }) => theme.amber}; }
    .str { color: #a3e635; }
    .num { color: #60a5fa; }
  }

  .highlights {
    display: flex;
    gap: 3rem;
    flex-wrap: wrap;
    padding: 2.5rem 3rem;

    @media (max-width: 480px) {
      gap: 1.75rem 2rem;
      padding: 1.75rem 1.5rem;
    }
    background: ${({ theme }) => theme.card};
    border: 1px solid ${({ theme }) => theme.border};
    border-radius: 12px;
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s;

    &.visible {
      opacity: 1;
      transform: none;
    }
  }

  .hl-item {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .hl-value {
    font-size: 2.5rem;
    font-weight: 900;
    background: ${({ theme }) => theme.gradient};
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    line-height: 1;
  }

  .hl-label {
    font-size: 0.875rem;
    color: ${({ theme }) => theme.textMuted};
  }
`;
