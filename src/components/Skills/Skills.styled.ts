import styled from 'styled-components';

export const SkillsWrapper = styled.section`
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
    grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr));
    gap: 1.5rem;
  }

  .sg {
    min-width: 0;
    background: ${({ theme }) => theme.card};
    border: 1px solid ${({ theme }) => theme.border};
    border-radius: 12px;
    padding: 1.5rem;
    opacity: 0;
    transform: translateY(24px);
    transition: opacity 0.5s ease, transform 0.5s ease, border-color 0.3s;

    &.visible {
      opacity: 1;
      transform: none;
    }

    &:hover {
      border-color: rgba(244,63,94,0.35);
    }
  }

  .sg-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.8rem;
    color: ${({ theme }) => theme.amber};
    letter-spacing: 0.08em;
    text-transform: uppercase;
    margin-bottom: 1rem;
  }

  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .tag {
    padding: 0.3rem 0.75rem;
    background: rgba(244,63,94,0.08);
    border: 1px solid rgba(244,63,94,0.2);
    border-radius: 20px;
    font-size: 0.825rem;
    color: ${({ theme }) => theme.text};
    font-weight: 500;
    transition: background 0.2s, border-color 0.2s, color 0.2s;

    &:hover {
      background: rgba(244,63,94,0.16);
      border-color: ${({ theme }) => theme.rose};
      color: ${({ theme }) => theme.rose};
    }
  }
`;
