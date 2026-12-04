import styled, { keyframes } from 'styled-components';

const floatOrb = keyframes`
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -20px) scale(1.05); }
  66% { transform: translate(-20px, 15px) scale(0.97); }
`;

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(32px); }
  to { opacity: 1; transform: translateY(0); }
`;

const gradientShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const photoAppear = keyframes`
  from { opacity: 0; transform: translateX(40px) scale(0.95); }
  to { opacity: 1; transform: translateX(0) scale(1); }
`;

export const HeroWrapper = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
  padding: 0 2rem;

  @media (max-width: 480px) {
    padding: 0 1.25rem;
  }

  .bg-orbs {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 0;
  }

  .orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
    animation: ${floatOrb} 12s ease-in-out infinite;
  }

  .orb1 {
    width: 500px;
    height: 500px;
    background: radial-gradient(circle, rgba(244,63,94,0.18) 0%, transparent 70%);
    top: -80px;
    right: -80px;
    animation-delay: 0s;
  }

  .orb2 {
    width: 350px;
    height: 350px;
    background: radial-gradient(circle, rgba(251,146,60,0.14) 0%, transparent 70%);
    bottom: 80px;
    left: -60px;
    animation-delay: -4s;
  }

  .orb3 {
    width: 240px;
    height: 240px;
    background: radial-gradient(circle, rgba(236,72,153,0.12) 0%, transparent 70%);
    top: 50%;
    left: 45%;
    animation-delay: -8s;
  }

  .content {
    position: relative;
    z-index: 1;
    max-width: 1100px;
    margin: 0 auto;
    width: 100%;
    padding-top: 80px;
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 4rem;
    align-items: center;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
      text-align: center;
    }
  }

  .text-col {
    display: flex;
    flex-direction: column;
    align-items: flex-start;

    @media (max-width: 768px) {
      align-items: center;
    }
  }

  .greeting {
    font-family: 'JetBrains Mono', monospace;
    font-size: 1rem;
    color: ${({ theme }) => theme.rose};
    letter-spacing: 0.1em;
    margin-bottom: 0.75rem;
    opacity: 0;
    animation: ${fadeUp} 0.7s ease 0.1s forwards;
  }

  .name {
    font-size: clamp(2.5rem, 7vw, 5rem);
    font-weight: 900;
    line-height: 1;
    letter-spacing: -0.03em;
    background: ${({ theme }) => theme.gradient};
    background-size: 200% 200%;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: ${fadeUp} 0.7s ease 0.2s forwards, ${gradientShift} 5s ease infinite;
    opacity: 0;
    margin-bottom: 1rem;
  }

  .title-line {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-family: 'JetBrains Mono', monospace;
    font-size: clamp(1rem, 2.2vw, 1.35rem);
    font-weight: 500;
    margin-bottom: 2rem;
    opacity: 0;
    animation: ${fadeUp} 0.7s ease 0.35s forwards;

    .bracket {
      color: ${({ theme }) => theme.amber};
      opacity: 0.7;
    }

    .title {
      color: ${({ theme }) => theme.text};
    }
  }

  .desc {
    max-width: 520px;
    font-size: 1.05rem;
    line-height: 1.75;
    color: ${({ theme }) => theme.textMuted};
    margin-bottom: 2.5rem;
    opacity: 0;
    animation: ${fadeUp} 0.7s ease 0.5s forwards;

    strong {
      color: ${({ theme }) => theme.text};
      font-weight: 600;
    }
  }

  .actions {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
    opacity: 0;
    animation: ${fadeUp} 0.7s ease 0.65s forwards;

    @media (max-width: 768px) {
      justify-content: center;
    }
  }

  .btn-primary {
    display: inline-flex;
    align-items: center;
    padding: 0.8rem 2rem;
    background: ${({ theme }) => theme.gradient};
    color: #fff;
    text-decoration: none;
    font-weight: 700;
    font-size: 0.95rem;
    border-radius: 6px;
    transition: opacity 0.2s, transform 0.2s;

    &:hover {
      opacity: 0.85;
      transform: translateY(-2px);
    }
  }

  .btn-download {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.8rem 2rem;
    border: 1.5px solid ${({ theme }) => theme.rose};
    color: ${({ theme }) => theme.rose};
    text-decoration: none;
    font-weight: 600;
    font-size: 0.95rem;
    border-radius: 6px;
    transition: background 0.2s, color 0.2s, transform 0.2s;

    &:hover {
      background: ${({ theme }) => theme.rose};
      color: #fff;
      transform: translateY(-2px);
    }
  }

  .photo-col {
    display: flex;
    justify-content: center;
    opacity: 0;
    animation: ${photoAppear} 0.9s ease 0.4s forwards;

    @media (max-width: 768px) {
      order: -1;
    }
  }

  .photo-frame {
    position: relative;
    width: 280px;
    height: 320px;
    border-radius: 16px;
    overflow: hidden;
    border: 2px solid ${({ theme }) => theme.border};
    box-shadow: 0 0 60px rgba(244,63,94,0.15), 0 0 0 1px rgba(244,63,94,0.08);

    &::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(to bottom, transparent 60%, rgba(10,6,8,0.6) 100%);
      z-index: 1;
    }
  }

  .photo {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
    display: block;
  }

  @media (max-width: 600px) {
    .actions {
      flex-direction: column;
      align-items: center;
    }

    .photo-frame {
      width: 200px;
      height: 230px;
    }
  }
`;
