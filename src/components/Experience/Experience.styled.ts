import styled from 'styled-components';

export const ExperienceWrapper = styled.section`
  padding: 7rem 2rem;

  @media (max-width: 480px) {
    padding-left: 1.25rem;
    padding-right: 1.25rem;
  }

  .container {
    max-width: 900px;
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
    margin-bottom: 0.75rem;
  }

  .s-sub {
    font-size: 1rem;
    color: ${({ theme }) => theme.textMuted};
  }

  .timeline {
    position: relative;
    padding-left: 2rem;

    @media (max-width: 480px) {
      padding-left: 1rem;
    }

    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 8px;
      bottom: 8px;
      width: 1px;
      background: linear-gradient(to bottom, ${({ theme }) => theme.rose}, transparent);
    }
  }

  .ti {
    position: relative;
    padding-left: 2.5rem;

    @media (max-width: 480px) {
      padding-left: 1.25rem;
    }
    padding-bottom: 3rem;
    opacity: 0;
    transform: translateX(-16px);
    transition: opacity 0.5s ease, transform 0.5s ease;

    &.visible {
      opacity: 1;
      transform: none;
    }

    &:last-child {
      padding-bottom: 0;
    }
  }

  .dot {
    position: absolute;
    left: -2.125rem;

    @media (max-width: 480px) {
      left: -1.3rem;
    }
    top: 6px;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    border: 2px solid ${({ theme }) => theme.textMuted};
    background: ${({ theme }) => theme.bg};
    transition: border-color 0.2s;

    &.cur {
      border-color: ${({ theme }) => theme.rose};
      background: ${({ theme }) => theme.rose};
      box-shadow: 0 0 10px ${({ theme }) => theme.rose};
    }
  }

  .card {
    background: ${({ theme }) => theme.card};
    border: 1px solid ${({ theme }) => theme.border};
    border-radius: 10px;
    padding: 1.5rem;
    overflow-wrap: anywhere;

    @media (max-width: 480px) {
      padding: 1.25rem 1rem;
    }
    transition: border-color 0.3s;

    &:hover {
      border-color: rgba(244,63,94,0.3);
    }
  }

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 1rem;
    margin-bottom: 0.35rem;
    flex-wrap: wrap;
  }

  .role {
    font-size: 1.05rem;
    font-weight: 700;
    color: ${({ theme }) => theme.text};
  }

  .period {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.8rem;
    color: ${({ theme }) => theme.amber};
    white-space: nowrap;

    @media (max-width: 600px) {
      white-space: normal;
    }
  }

  .company {
    font-size: 0.9rem;
    color: ${({ theme }) => theme.rose};
    font-weight: 500;
    margin-bottom: 1rem;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.6rem;
  }

  .note {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.72rem;
    font-weight: 500;
    color: ${({ theme }) => theme.amber};
    border: 1px solid ${({ theme }) => theme.border};
    border-radius: 999px;
    padding: 0.15rem 0.6rem;
  }

  .stack {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
    margin-top: 1rem;
  }

  .stack-tag {
    padding: 0.15rem 0.5rem;
    background: rgba(251,146,60,0.08);
    border: 1px solid rgba(251,146,60,0.2);
    border-radius: 4px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.7rem;
    color: ${({ theme }) => theme.amber};
  }

  .links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1rem;
    margin-top: 0.9rem;
  }

  .link {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.8rem;
    color: ${({ theme }) => theme.rose};
    text-decoration: none;
    border-bottom: 1px dashed rgba(244,63,94,0.4);
    transition: border-color 0.2s;

    &:hover {
      border-bottom-color: ${({ theme }) => theme.rose};
    }
  }

  .education {
    margin-top: 3.5rem;
    padding-left: 2rem;

    @media (max-width: 480px) {
      padding-left: 0;
    }
  }

  .edu-title {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.85rem;
    color: ${({ theme }) => theme.rose};
    letter-spacing: 0.1em;
    margin-bottom: 1rem;
  }

  .edu-school {
    font-size: 0.9rem;
    color: ${({ theme }) => theme.textMuted};
    line-height: 1.6;
  }

  .list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.4rem;

    li {
      font-size: 0.9rem;
      color: ${({ theme }) => theme.textMuted};
      padding-left: 1rem;
      position: relative;
      line-height: 1.6;

      &::before {
        content: '▸';
        position: absolute;
        left: 0;
        color: ${({ theme }) => theme.amber};
        font-size: 0.7rem;
        top: 0.2em;
      }
    }
  }
`;
