import styled from 'styled-components';

export const ContactWrapper = styled.section`
  padding: 7rem 2rem 5rem;

  @media (max-width: 480px) {
    padding-left: 1.25rem;
    padding-right: 1.25rem;
  }

  .container {
    max-width: 720px;
    margin: 0 auto;
  }

  .head {
    margin-bottom: 3.5rem;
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

  .links {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s;

    &.visible {
      opacity: 1;
      transform: none;
    }
  }

  .link-card {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    padding: 1.25rem 1.5rem;

    @media (max-width: 480px) {
      gap: 0.85rem;
      padding: 1rem;
    }
    background: ${({ theme }) => theme.card};
    border: 1px solid ${({ theme }) => theme.border};
    border-radius: 10px;
    text-decoration: none;
    transition: border-color 0.25s, transform 0.25s;

    &:hover {
      border-color: ${({ theme }) => theme.rose};
      transform: translateX(4px);

      .link-arrow {
        color: ${({ theme }) => theme.rose};
        transform: translateX(4px);
      }
    }
  }

  .link-icon {
    font-size: 1.25rem;
    width: 2.5rem;
    height: 2.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(244,63,94,0.1);
    border-radius: 8px;
    color: ${({ theme }) => theme.rose};
    flex-shrink: 0;
  }

  .link-info {
    flex: 1;
    min-width: 0;
  }

  .link-label {
    font-size: 0.75rem;
    color: ${({ theme }) => theme.textMuted};
    text-transform: uppercase;
    letter-spacing: 0.08em;
    font-family: 'JetBrains Mono', monospace;
    margin-bottom: 0.2rem;
  }

  .link-value {
    font-size: 1rem;
    font-weight: 600;
    color: ${({ theme }) => theme.text};
    overflow-wrap: anywhere;

    @media (max-width: 480px) {
      font-size: 0.9rem;
    }

    @media (max-width: 380px) {
      font-size: 0.85rem;
    }
  }

  .link-arrow {
    font-size: 1.1rem;
    color: ${({ theme }) => theme.textMuted};
    transition: color 0.25s, transform 0.25s;
    margin-left: auto;

    @media (max-width: 380px) {
      display: none;
    }
  }
`;
