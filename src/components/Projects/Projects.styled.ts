import styled from 'styled-components';

export const ProjectsWrapper = styled.section`
  padding: 7rem 2rem;

  @media (max-width: 480px) {
    padding-left: 1.25rem;
    padding-right: 1.25rem;
  }
  background: ${({ theme }) => theme.bg2};

  .container {
    max-width: 1100px;
    margin: 0 auto;
  }

  .head {
    margin-bottom: 4rem;
    text-align: center;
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
    margin-bottom: 0.75rem;
  }

  .s-sub {
    font-size: 1rem;
    color: ${({ theme }) => theme.textMuted};
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr));
    gap: 1.5rem;
  }

  .pc {
    min-width: 0;
    background: ${({ theme }) => theme.card};
    border: 1px solid ${({ theme }) => theme.border};
    border-radius: 12px;
    padding: 2rem;
    overflow-wrap: anywhere;

    @media (max-width: 480px) {
      padding: 1.5rem 1.25rem;
    }
    opacity: 0;
    transform: translateY(28px);
    transition: opacity 0.5s ease, transform 0.5s ease, border-color 0.3s;

    &.visible {
      opacity: 1;
      transform: none;
    }

    &:hover {
      border-color: rgba(244,63,94,0.35);
    }
  }

  .icon {
    font-size: 1.75rem;
    margin-bottom: 1rem;
    background: ${({ theme }) => theme.gradient};
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    line-height: 1;
  }

  .title {
    font-size: 1.15rem;
    font-weight: 700;
    color: ${({ theme }) => theme.text};
    margin-bottom: 0.75rem;
  }

  .desc {
    font-size: 0.9rem;
    line-height: 1.7;
    color: ${({ theme }) => theme.textMuted};
    margin-bottom: 1.25rem;
    flex: 1;
  }

  .meta {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.72rem;
    letter-spacing: 0.05em;
    color: ${({ theme }) => theme.textMuted};
    margin-bottom: 0.35rem;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
  }

  .nda {
    padding: 0.1rem 0.45rem;
    border: 1px solid ${({ theme }) => theme.border};
    border-radius: 999px;
    font-size: 0.65rem;
    color: ${({ theme }) => theme.textMuted};
    white-space: nowrap;
  }

  .title a {
    color: inherit;
    text-decoration: none;

    .arrow {
      color: ${({ theme }) => theme.rose};
      transition: transform 0.2s;
      display: inline-block;
    }

    &:hover .arrow {
      transform: translate(2px, -2px);
    }
  }

  .tech {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin-top: auto;
  }

  .tag {
    padding: 0.2rem 0.6rem;
    background: rgba(251,146,60,0.08);
    border: 1px solid rgba(251,146,60,0.2);
    border-radius: 4px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.75rem;
    color: ${({ theme }) => theme.amber};
  }
`;
