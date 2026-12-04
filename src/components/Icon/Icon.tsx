import React from 'react';

/* Inline SVG icons drawn with currentColor. Unicode glyphs such as ↗ ✉ ✈ ☎
   turn into colour emoji on iOS, so links use these instead. */

export type IconName = 'arrowUpRight' | 'arrowRight' | 'mail' | 'send' | 'phone' | 'linkedin' | 'github';

const PATHS: Record<IconName, React.ReactNode> = {
  arrowUpRight: <path d="M7 17 17 7M8 7h9v9" />,
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </>
  ),
  send: <path d="M21.5 3.5 2.5 10.8l7 2.7 2.7 7 9.3-17Zm0 0L9.5 13.5" />,
  phone: (
    <path d="M5 3.5h3.2l1.6 4.2-2.2 1.4a11 11 0 0 0 5.3 5.3l1.4-2.2 4.2 1.6V17a2 2 0 0 1-2 2A15.5 15.5 0 0 1 3 5.5a2 2 0 0 1 2-2Z" />
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10.5V16M8 7.5v.01M12 16v-5.5M12 13a2.5 2.5 0 0 1 5 0v3" />
    </>
  ),
  github: (
    <path d="M9 19c-4 1.3-4-2-6-2.5m12 5v-3.5a3 3 0 0 0-.9-2.4c2.9-.3 6-1.4 6-6.4a5 5 0 0 0-1.4-3.5 4.6 4.6 0 0 0-.1-3.5s-1.1-.3-3.6 1.4a12.4 12.4 0 0 0-6.5 0C6 1.9 4.9 2.2 4.9 2.2a4.6 4.6 0 0 0-.1 3.5A5 5 0 0 0 3.4 9.2c0 5 3.1 6.1 6 6.4a3 3 0 0 0-.9 2.4V21.5" />
  ),
};

interface Props {
  name: IconName;
  size?: number | string;
  className?: string;
}

const Icon: React.FC<Props> = ({ name, size = '1em', className }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
    style={{ display: 'inline-block', verticalAlign: '-0.125em', flexShrink: 0 }}
  >
    {PATHS[name]}
  </svg>
);

export default Icon;
