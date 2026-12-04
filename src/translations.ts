import type { IconName } from './components/Icon/Icon';
import { YEARS_OF_EXPERIENCE } from './career';

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Job {
  role: string;
  company: string;
  /** Employment type, e.g. "Part-time" — shown as a badge next to the company. */
  note: string;
  period: string;
  current: boolean;
  items: string[];
  stack: string[];
  links: ProjectLink[];
}

export interface Project {
  icon: string;
  title: string;
  /** Where it was built, e.g. "RocketSEO · 2026". */
  company: string;
  desc: string;
  tech: string[];
  /** Public URL; empty string when the project is private or not live. */
  href: string;
}

interface Dict {
  nav: { about: string; skills: string; experience: string; projects: string; contact: string };
  hero: { greeting: string; name: string; title: string; desc: string; cta: string; downloadCV: string };
  about: {
    label: string;
    title: string;
    text1: string;
    text2: string;
    highlights: { value: string; label: string }[];
  };
  skills: { label: string; title: string; sub: string; groups: { label: string; tags: string[] }[] };
  experience: {
    label: string;
    title: string;
    sub: string;
    stackLabel: string;
    jobs: Job[];
    education: { title: string; degree: string; school: string; period: string };
  };
  projects: { label: string; title: string; sub: string; open: string; nda: string; list: Project[] };
  contact: {
    label: string;
    title: string;
    sub: string;
    links: { icon: IconName; label: string; value: string; href: string }[];
  };
  footer: { copy: string };
}

const STACK = {
  rocket: ['Next.js 16', 'React 19', 'TypeScript', 'Vue 3', 'Inertia.js', 'MUI', 'Tailwind CSS 4', 'TanStack Query', 'Zod', 'Saleor GraphQL', 'WebGL / GLSL', 'Vitest', 'Playwright', 'GitHub Actions'],
  trueSpace: ['Nuxt 4', 'Vue 3', 'TypeScript', 'Pinia', 'Nuxt UI', 'Tailwind CSS', 'Tiptap', 'WebSockets', 'GSAP', 'Zod', 'Next.js 16', 'React 19', 'Vercel AI SDK', 'fal.ai', 'Drizzle ORM'],
  tinder: ['Vue 3', 'TypeScript', 'Pinia', 'Socket.IO', 'Laravel Reverb', 'WebSockets', 'GSAP', 'Swiper', 'REST API', 'PWA', 'OneSignal', 'Vite'],
  csg: ['Vue 3', 'Nuxt 3', 'TypeScript', 'SSR/SSG', 'GraphQL', 'Tailwind CSS', 'SCSS'],
  unicorn: ['React 18', 'TypeScript', 'Effector', 'Recharts', 'MUI', 'Docker', 'Node.js', 'Express'],
  sports: ['Vue 2', 'jQuery', 'Laravel Blade', 'SCSS', 'Bootstrap', 'Axios', 'DataTables', 'Laravel Mix'],
  kokos: ['React', 'TypeScript', 'Redux', 'Axios', 'SCSS', 'Tailwind CSS', 'styled-components', 'HTML5', 'CSS3', 'JavaScript', '1C-Bitrix'],
};

const LINKS = {
  swois: { label: 'swois.com', href: 'https://swois.com' },
  trueSpaceAi: { label: 'truespaceai.com', href: 'https://truespaceai.com' },
  embody: { label: 'Embody World — embody.rs', href: 'https://embody.rs' },
  sports: { label: 'проспорт40.рф', href: 'https://xn--40-emcadbfdgn.xn--p1ai/' },
  poshjewel: { label: 'poshjewel.ru', href: 'https://poshjewel.ru' },
  cliphair: { label: 'cliphair.ru', href: 'https://cliphair.ru' },
  ikc: { label: 'ikc-rk.ru', href: 'https://ikc-rk.ru' },
  encelade: { label: 'encelade.store', href: 'https://encelade.store' },
  dba: { label: 'dba-group.ru', href: 'https://dba-group.ru' },
  morphe: { label: 'HardCode Morphe — demo', href: 'https://front.hardcode.sorokarm.ru/index_morphe.html' },
  hardcode: { label: 'hardcode.team', href: 'https://hardcode.team/' },
  myglo: { label: 'glo — myglo.com', href: 'https://www.myglo.com/ru-kz/' },
  avatariya: { label: 'avatariya.com', href: 'https://avatariya.com/' },
  alsi: { label: 'corp.alsi.kz', href: 'https://corp.alsi.kz/' },
  globalBar: { label: 'Global Bar — global.dobads.com', href: 'https://global.dobads.com/' },
  fjc: { label: 'FJC Library — lib.jewlab.org', href: 'https://lib.jewlab.org/' },
  unicorn: { label: 'Unicorn — my.unicornbrothers.world', href: 'https://my.unicornbrothers.world/' },
  veruschka: { label: 'Veruschka — veruschka.ru', href: 'https://veruschka.ru' },
};

const TECH = {
  smileSite: ['Next.js 16', 'React 19', 'TypeScript', 'WebGL', 'GLSL', 'Web Animations API', 'next-intl', 'Vitest', 'Playwright'],
  smileCabinet: ['Next.js 16', 'React 19', 'MUI', 'TanStack Query', 'react-hook-form', 'Zod', 'openapi-typescript', 'Laravel Echo', 'MSW'],
  globalBar: ['Next.js 16', 'Saleor GraphQL', 'Wagtail CMS', 'zustand', 'Zod', 'MapLibre', 'react-pdf', 'Apollo'],
  domora: ['Vue 3', 'TypeScript', 'Inertia.js', 'Laravel 12', 'Tailwind CSS 4', 'shadcn-vue', 'Pinia', 'Laravel Reverb', 'Vitest', 'Vue Test Utils'],
  fjc: ['Next.js 16', 'Server Actions', 'React 19', 'TypeScript', 'Zod', 'Tiptap'],
  swois: ['Nuxt 4', 'Vue 3', 'TypeScript', 'Pinia', 'WebSockets', 'GSAP', 'Tiptap', 'Zod'],
  trueSpaceAi: ['Next.js 16', 'React 19', 'Vercel AI SDK', 'fal.ai', 'Drizzle ORM'],
  morphe: ['Three.js', 'WebGL', 'JavaScript', 'jQuery', 'Canvas 2D', 'Slick', 'SCSS'],
  tinder: ['Vue 3', 'TypeScript', 'GSAP', 'Pinia', 'Socket.IO', 'Laravel Reverb', 'PWA'],
};

const CONTACT_LINKS = (phone: string): { icon: IconName; label: string; value: string; href: string }[] => [
  { icon: 'mail', label: 'Email', value: 'prudyusmarina@gmail.com', href: 'mailto:prudyusmarina@gmail.com' },
  { icon: 'send', label: 'Telegram', value: '@marypru', href: 'https://t.me/marypru' },
  { icon: 'phone', label: phone, value: '+373 77 723 432', href: 'tel:+37377723432' },
  { icon: 'phone', label: `${phone} 2`, value: '+373 60 308 023', href: 'tel:+37360308023' },
  { icon: 'linkedin', label: 'LinkedIn', value: 'marinaprudyus', href: 'https://www.linkedin.com/in/marinaprudyus-3629b72a0' },
  { icon: 'github', label: 'GitHub', value: 'MaryPru', href: 'https://github.com/MaryPru' },
];

const en: Dict = {
  nav: {
    about: 'About',
    skills: 'Skills',
    experience: 'Experience',
    projects: 'Projects',
    contact: 'Contact',
  },
  hero: {
    greeting: "Hi, I'm",
    name: 'Marina Prudyus',
    title: 'Frontend Developer',
    desc: `${YEARS_OF_EXPERIENCE}+ years building <strong>fast, accessible and animated</strong> web products — from marketing sites and B2B platforms to real-time and AI apps. Working with <strong>Vue 3 / Nuxt</strong>, <strong>React / Next.js</strong>, <strong>GSAP</strong> and <strong>WebGL</strong>.`,
    cta: 'View my work',
    downloadCV: 'Download CV',
  },
  about: {
    label: '// about me',
    title: 'Crafting interfaces that move',
    text1: `Frontend developer with <strong>${YEARS_OF_EXPERIENCE}+ years of commercial experience</strong> (since 2021). I build production products on Vue 3 / Nuxt and React / Next.js: multilingual marketing sites, patient portals, B2B e-commerce, real-time messengers, AI media generation and fintech apps.`,
    text2: 'I care about <strong>performance, accessibility and clean architecture</strong> — SSR/SSG, Lighthouse 97–98, WCAG 2.2 AA, unit and E2E tests with Vitest and Playwright. I love motion: GSAP timelines, WebGL scenes with GLSL shaders, gestures and SVG animation. I use Claude Code and Codex every day.',
    highlights: [
      { value: `${YEARS_OF_EXPERIENCE}+`, label: 'Years of experience' },
      { value: '20+', label: 'Projects delivered' },
      { value: '7', label: 'Companies worked at' },
    ],
  },
  skills: {
    label: '// skills',
    title: 'Tech stack',
    sub: 'Tools and technologies I use every day',
    groups: [
      { label: 'Core', tags: ['HTML5', 'CSS3', 'SCSS / Sass', 'JavaScript (ES6+)', 'TypeScript'] },
      { label: 'Frameworks', tags: ['Vue 3', 'Nuxt 3 / 4', 'React 19', 'Next.js (App Router)', 'Inertia.js'] },
      { label: 'State & Data', tags: ['Pinia', 'Redux', 'Effector', 'Zustand', 'RxJS', 'TanStack Query', 'Zod'] },
      { label: 'API & Real-time', tags: ['REST', 'GraphQL / Apollo', 'WebSockets', 'Socket.IO', 'Laravel Reverb'] },
      { label: 'UI & Styling', tags: ['Tailwind CSS', 'Nuxt UI', 'MUI', 'shadcn-vue', 'styled-components', 'Tiptap', 'WCAG 2.2'] },
      { label: 'Animation', tags: ['GSAP', 'WebGL', 'Three.js', 'GLSL', 'SVG Animation'] },
      { label: 'AI', tags: ['Vercel AI SDK', 'fal.ai', 'Claude Code', 'Codex'] },
      { label: 'Testing & Tools', tags: ['Vitest', 'Vue Test Utils', 'Playwright', 'MSW', 'GitHub Actions', 'Vite', 'Docker', 'Git', 'Figma'] },
      { label: 'Backend / Other', tags: ['PHP / Laravel', 'Node.js / Express', 'Firebase', 'PWA', '1C-Bitrix'] },
    ],
  },
  experience: {
    label: '// experience',
    title: 'Career path',
    sub: 'Companies and roles that shaped my skills',
    stackLabel: 'Stack',
    jobs: [
      {
        role: 'Frontend Developer (Next.js, React, Vue 3)',
        company: 'RocketSEO',
        note: '',
        period: '04/2026 — Present',
        current: true,
        items: [
          'SmileDent website — built a multilingual site for a dental clinic network on Next.js 16 (App Router, Cache Components) and next-intl: 20 routes, 100+ components, WCAG 2.2 AA, Lighthouse 97–98; integrated an interactive WebGL 3D tooth (GLSL shader) with adaptive render quality.',
          'SmileDent patient cabinet — developed a patient portal (appointments, treatment plans, payments, chat, family access, shop) with MUI, TanStack Query and react-hook-form; core package shared with React Native.',
          'Global Bar — developed a closed B2B storefront and admin dashboard for a HoReCa supplier: catalog, checkout, orders, invoices, RO/RU; Saleor GraphQL, Wagtail CMS, React + Apollo.',
          'Domora — built the frontend of a creator subscription platform on Vue 3 + Inertia.js (Laravel 12): real-time chat on Laravel Reverb, payments, tips, mass DM, creator analytics, 2FA.',
          'FJC CRM & Library — built an education CRM on Next.js Server Actions: lesson workflow, kanban with multi-filters, multilingual Tiptap editor, AI-generated branded lesson PDFs.',
          'Testing — wrote unit and component tests (Vitest, Vue Test Utils) and E2E tests (Playwright) with MSW mocks; typed API contracts (Zod, openapi-typescript); CI on GitHub Actions.',
        ],
        stack: STACK.rocket,
        links: [LINKS.globalBar, LINKS.fjc],
      },
      {
        role: 'Frontend Developer (Nuxt 4, Next.js)',
        company: 'TrueSpace — SWOIS, TrueSpace AI',
        note: 'Part-time · startup, project-based',
        period: '04/2026 — 11/2026',
        current: false,
        items: [
          'SWOIS (04–11/2026) — developed the Nuxt 4 + TypeScript frontend of a Skool-style platform for online communities and courses with ~2,000 users (SSR, BFF layer).',
          'Built the real-time messenger from scratch (17 components, 13 composables, 6 Pinia stores): 1:1 and group chats over WebSockets, reactions, read status, stories; GSAP animations and swipe gestures.',
          'Implemented polls, favorites and sharing via the Web Share API; redesigned the feed, post cards, composer and comments.',
          "Reviewed teammates' pull requests, focusing on architecture, TypeScript typing and reuse of shared UI components.",
          'TrueSpace AI (05–08/2026) — integrated 10+ AI image and video models (Veo, Kling, Seedance, GPT Image, Nano Banana and others) into the Next.js + React chat; moved media generation to fal.ai.',
          'Built live generation cost estimation and multi-scene video generation with keyframes and text/image-to-video modes; implemented email sign-up and onboarding tours (NextStep.js).',
        ],
        stack: STACK.trueSpace,
        links: [LINKS.swois, LINKS.trueSpaceAi],
      },
      {
        role: 'Frontend Developer (Vue 3)',
        company: 'Tinder One (dating platform), ScanLove',
        note: '',
        period: '08/2025 — 04/2026',
        current: false,
        items: [
          'Core frontend developer of the Tinder One web app (Vue 3 + TypeScript): dating platform with 400K+ downloads and a 4.6/5 store rating.',
          'Built real-time chats: 1:1 on Socket.IO and group (clubs) on Laravel Reverb via a native WebSocket client with private-channel auth, heartbeat and auto-reconnect.',
          'Developed the Reels short-video feature end-to-end: upload, viewer, profile grid, editing and deletion (Swiper).',
          'Implemented smooth GSAP swipe animations and gesture handling for mobile and desktop; added push notifications (OneSignal) and the PWA install prompt.',
          'Created all 14 reusable composables and 50+ UI components; designed 4 of 6 Pinia stores with selective persistence.',
        ],
        stack: STACK.tinder,
        links: [],
      },
      {
        role: 'Frontend Developer (Vue 3, Nuxt 3)',
        company: 'CSG Group',
        note: '',
        period: '05/2024 — 07/2025',
        current: false,
        items: [
          'Delivered 8 production projects with Vue 3, Nuxt 3 (SSR & SSG) and TypeScript in a team of 5, mostly SEO-friendly e-commerce storefronts.',
          "Key projects: Veruschka, jewelry online store, and Embody World, international women's fashion store.",
          'Integrated REST and GraphQL APIs, managing complex data flows and asynchronous state.',
          'Built authentication and authorization flows and protected routes (Vue Router).',
          'Styled UI with Tailwind CSS and SCSS in close collaboration with designers.',
        ],
        stack: STACK.csg,
        links: [LINKS.embody, LINKS.encelade],
      },
      {
        role: 'Frontend Developer (React, TypeScript)',
        company: 'Fintech Platform — Unicorn, Magelec',
        note: '',
        period: '01/2024 — 05/2024 · 08/2025 — 10/2025',
        current: false,
        items: [
          'Developed a React 18 + TypeScript investment platform with ~10,000 users: stocks, bonds, referral programs and installment plans.',
          'Implemented investment dashboards, portfolios and financial analytics with interactive charts (Recharts) and real-time data.',
          'Built referral system flows end-to-end: referral links, QR codes, tracking and reward visualization.',
          'Managed business logic and state with Effector; implemented financial forms and verification flows with validation and error states.',
          'Part-time 08–10/2025 (Magelec white-label): built share reservation and installment payment logic and the Mystery Box feature; added a user qualifiers module to the MUI admin panel and updated Node.js/Express APIs.',
        ],
        stack: STACK.unicorn,
        links: [LINKS.unicorn],
      },
      {
        role: 'Frontend Developer (Vue 2, jQuery)',
        company: 'Sports Platform',
        note: 'Part-time',
        period: '05/2022 — 05/2023 · 02/2024 — 01/2025',
        current: false,
        items: [
          'Developed and maintained a sports competition registration portal (Laravel) with online payments, barcode e-tickets, statistics and interactive UI.',
          'Extended a legacy Vue 2 codebase with new features; integrated APIs via Axios.',
          'Built data tables with sorting, filtering and export (DataTables) for sports statistics and validation for complex forms.',
          '02/2024–01/2025: redesigned the homepage and cart UX, built a Sportmaster cashback promo and responsive detail pages.',
        ],
        stack: STACK.sports,
        links: [LINKS.sports],
      },
      {
        role: 'Frontend Developer (React, 1C-Bitrix)',
        company: 'Kokos Group',
        note: '',
        period: '11/2021 — 01/2024',
        current: false,
        items: [
          'React + TypeScript (06/2023–01/2024, moved up from the 1C-Bitrix team) — developed responsive web apps (Hooks, Context API, Redux) with REST API integration via Axios.',
          'Built reusable UI components and maintained a consistent design system; styled apps with SCSS, Tailwind CSS and styled-components.',
          'HTML, CSS, 1C-Bitrix (11/2021–06/2023) — turned UX/UI designs into pixel-perfect, responsive pages and integrated them into 1C-Bitrix site and component templates.',
          'Maintained existing websites: faster page loads, performance tuning and cross-browser compatibility fixes.',
        ],
        stack: STACK.kokos,
        links: [LINKS.morphe, LINKS.hardcode, LINKS.myglo, LINKS.avatariya, LINKS.alsi],
      },
    ],
    education: {
      title: 'Education',
      degree: 'Applied Informatics in Economics',
      school: 'Pridnestrovian State University named after T. G. Shevchenko, Rybnitsa branch',
      period: '2009 — 2014',
    },
  },
  projects: {
    label: '// projects',
    title: 'Selected work',
    sub: 'Commercial products I have built',
    open: 'Open',
    nda: 'NDA · private project',
    list: [
      {
        icon: '✦',
        title: 'SmileDent website',
        company: 'RocketSEO · 2026',
        desc: 'Multilingual marketing website for a dental clinic network. 20 routes, 100+ components, WCAG 2.2 AA, Lighthouse 97–98. Motion layer with an interactive WebGL 3D tooth (GLSL raymarching shader): smooth scan → plan → treatment → result modes, cursor tracking, adaptive render quality by FPS and a static-image fallback.',
        tech: TECH.smileSite,
        href: '',
      },
      {
        icon: '◈',
        title: 'SmileDent patient cabinet',
        company: 'RocketSEO · 2026',
        desc: 'Patient portal: auth, appointments, treatment plans, documents, payments, chat, family access, shop. Monorepo with a core package shared with React Native.',
        tech: TECH.smileCabinet,
        href: '',
      },
      {
        icon: '⬡',
        title: 'Global Bar B2B platform',
        company: 'RocketSEO · 2026',
        desc: 'Closed B2B storefront and admin dashboard for a HoReCa supplier: catalog, search, cart, checkout, orders, invoices, promos, news, RO/RU. Dashboard on React + Apollo (Saleor Dashboard fork).',
        tech: TECH.globalBar,
        href: LINKS.globalBar.href,
      },
      {
        icon: '❋',
        title: 'Domora',
        company: 'RocketSEO · 2026',
        desc: 'Creator & fan social platform with subscriptions: real-time chat (edit/delete, media, blocking), payments, tips and tip menu, mass DM, watermarked media posts, creator analytics, Google sign-in, 2FA, vault uploads.',
        tech: TECH.domora,
        href: '',
      },
      {
        icon: '◎',
        title: 'FJC CRM & Library',
        company: 'RocketSEO · 2026',
        desc: 'Education CRM and digital library for a Jewish community network: lesson workflow (start, forward, return, rewind, reassign), kanban and list with multi-filters and search, multilingual lesson editor, AI-generated branded lesson PDFs.',
        tech: TECH.fjc,
        href: LINKS.fjc.href,
      },
      {
        icon: '⟡',
        title: 'SWOIS',
        company: 'TrueSpace · 2026',
        desc: 'Skool-style platform for online communities and courses with ~2,000 users. Real-time messenger built from scratch: 1:1 and group chats, reactions, read status, stories, GSAP animations and swipe gestures; polls, redesigned feed and composer.',
        tech: TECH.swois,
        href: LINKS.swois.href,
      },
      {
        icon: '✧',
        title: 'TrueSpace AI',
        company: 'TrueSpace · 2026',
        desc: 'AI chat and media generation platform: 10+ image and video models (Veo, Kling, Seedance, GPT Image, Nano Banana), live generation cost estimation, multi-scene video generation with keyframes and text/image-to-video modes.',
        tech: TECH.trueSpaceAi,
        href: LINKS.trueSpaceAi.href,
      },
      {
        icon: '♡',
        title: 'Tinder One',
        company: '2025 — 2026',
        desc: 'Dating platform with 400K+ downloads and a 4.6/5 rating. Real-time chats on Socket.IO and Laravel Reverb, Reels short videos, GSAP swipe animations and gestures, push notifications and PWA.',
        tech: TECH.tinder,
        href: '',
      },
      {
        icon: '◐',
        title: 'HardCode Morphe',
        company: 'Kokos Group · HardCode',
        desc: 'Studio website concept with a morphing 3D shape in the hero on Three.js (WebGL), scroll animations, animated counters and canvas charts. Hand-coded from scratch, before AI tools.',
        tech: TECH.morphe,
        href: LINKS.morphe.href,
      },
    ],
  },
  contact: {
    label: '// contact',
    title: "Let's create something",
    sub: 'Open to new projects, collaborations, and creative challenges',
    links: CONTACT_LINKS('Phone'),
  },
  footer: {
    copy: '© 2026 Marina Prudyus. Built with React & passion for animation.',
  },
};

const ru: Dict = {
  nav: {
    about: 'Обо мне',
    skills: 'Навыки',
    experience: 'Опыт',
    projects: 'Проекты',
    contact: 'Контакты',
  },
  hero: {
    greeting: 'Привет, я',
    name: 'Марина Прудыус',
    title: 'Frontend-разработчик',
    desc: `${YEARS_OF_EXPERIENCE}+ лет создаю <strong>быстрые, доступные и анимированные</strong> веб-продукты — от маркетинговых сайтов и B2B-платформ до real-time и AI-приложений. Работаю с <strong>Vue 3 / Nuxt</strong>, <strong>React / Next.js</strong>, <strong>GSAP</strong> и <strong>WebGL</strong>.`,
    cta: 'Смотреть проекты',
    downloadCV: 'Скачать резюме',
  },
  about: {
    label: '// обо мне',
    title: 'Интерфейсы, которые живут',
    text1: `Frontend-разработчик с <strong>${YEARS_OF_EXPERIENCE}+ годами коммерческого опыта</strong> (с 2021 года). Делаю production-продукты на Vue 3 / Nuxt и React / Next.js: многоязычные маркетинговые сайты, личные кабинеты, B2B e-commerce, real-time мессенджеры, AI-генерацию медиа и финтех.`,
    text2: 'Мне важны <strong>производительность, доступность и чистая архитектура</strong> — SSR/SSG, Lighthouse 97–98, WCAG 2.2 AA, unit- и E2E-тесты на Vitest и Playwright. Люблю движение: GSAP-таймлайны, WebGL-сцены на GLSL-шейдерах, жесты и SVG-анимации. Каждый день работаю с Claude Code и Codex.',
    highlights: [
      { value: `${YEARS_OF_EXPERIENCE}+`, label: 'Лет опыта' },
      { value: '20+', label: 'Сданных проектов' },
      { value: '7', label: 'Компаний' },
    ],
  },
  skills: {
    label: '// навыки',
    title: 'Технологический стек',
    sub: 'Инструменты и технологии, с которыми я работаю каждый день',
    groups: [
      { label: 'Основа', tags: ['HTML5', 'CSS3', 'SCSS / Sass', 'JavaScript (ES6+)', 'TypeScript'] },
      { label: 'Фреймворки', tags: ['Vue 3', 'Nuxt 3 / 4', 'React 19', 'Next.js (App Router)', 'Inertia.js'] },
      { label: 'Состояние и данные', tags: ['Pinia', 'Redux', 'Effector', 'Zustand', 'RxJS', 'TanStack Query', 'Zod'] },
      { label: 'API и real-time', tags: ['REST', 'GraphQL / Apollo', 'WebSockets', 'Socket.IO', 'Laravel Reverb'] },
      { label: 'UI и стили', tags: ['Tailwind CSS', 'Nuxt UI', 'MUI', 'shadcn-vue', 'styled-components', 'Tiptap', 'WCAG 2.2'] },
      { label: 'Анимация', tags: ['GSAP', 'WebGL', 'Three.js', 'GLSL', 'SVG Animation'] },
      { label: 'AI', tags: ['Vercel AI SDK', 'fal.ai', 'Claude Code', 'Codex'] },
      { label: 'Тесты и инструменты', tags: ['Vitest', 'Vue Test Utils', 'Playwright', 'MSW', 'GitHub Actions', 'Vite', 'Docker', 'Git', 'Figma'] },
      { label: 'Backend / Другое', tags: ['PHP / Laravel', 'Node.js / Express', 'Firebase', 'PWA', '1C-Bitrix'] },
    ],
  },
  experience: {
    label: '// опыт',
    title: 'Карьерный путь',
    sub: 'Компании и роли, которые сформировали мои навыки',
    stackLabel: 'Стек',
    jobs: [
      {
        role: 'Frontend-разработчик (Next.js, React, Vue 3)',
        company: 'RocketSEO',
        note: '',
        period: '04/2026 — н.в.',
        current: true,
        items: [
          'SmileDent website — разработала многоязычный сайт сети стоматологий на Next.js 16 (App Router, Cache Components) и next-intl: 20 роутов, 100+ компонентов, WCAG 2.2 AA, Lighthouse 97–98; интегрировала интерактивный 3D-зуб на WebGL (GLSL-шейдер) с адаптивным качеством рендера.',
          'SmileDent patient cabinet — разработала личный кабинет пациента (записи, планы лечения, оплаты, чат, семейный доступ, магазин) на MUI, TanStack Query и react-hook-form; core-пакет, общий с React Native.',
          'Global Bar — разработала закрытую B2B-витрину и админку для поставщика HoReCa: каталог, оформление и история заказов, счета, RO/RU; Saleor GraphQL, Wagtail CMS, React + Apollo.',
          'Domora — сделала фронтенд платформы подписок для авторов на Vue 3 + Inertia.js (Laravel 12): real-time чат на Laravel Reverb, оплаты, донаты, массовые рассылки, аналитика, 2FA.',
          'FJC CRM & Library — разработала образовательную CRM на Next.js Server Actions: workflow уроков, канбан с мультифильтрами, многоязычный редактор на Tiptap, генерация брендированных PDF уроков с помощью AI.',
          'Тестирование — писала unit- и компонентные тесты (Vitest, Vue Test Utils) и E2E-тесты (Playwright) с моками на MSW; типизированные API-контракты (Zod, openapi-typescript); CI на GitHub Actions.',
        ],
        stack: STACK.rocket,
        links: [LINKS.globalBar, LINKS.fjc],
      },
      {
        role: 'Frontend-разработчик (Nuxt 4, Next.js)',
        company: 'TrueSpace — SWOIS, TrueSpace AI',
        note: 'Частичная занятость · стартап, проектная работа',
        period: '04/2026 — 11/2026',
        current: false,
        items: [
          'SWOIS (04–11/2026) — разрабатывала фронтенд на Nuxt 4 + TypeScript для платформы онлайн-сообществ и курсов в стиле Skool (~2 000 пользователей, SSR, BFF).',
          'С нуля создала real-time мессенджер (17 компонентов, 13 composables, 6 Pinia-сторов): личные и групповые чаты на WebSockets, реакции, статус прочтения, сторис; GSAP-анимации и свайп-жесты.',
          'Реализовала опросы, избранное и шеринг через Web Share API; переработала ленту, карточки постов, редактор и комментарии.',
          'Проводила ревью pull request’ов коллег: архитектура, типизация TypeScript, переиспользование общих UI-компонентов.',
          'TrueSpace AI (05–08/2026) — интегрировала 10+ AI-моделей для изображений и видео (Veo, Kling, Seedance, GPT Image, Nano Banana и др.) в чат на Next.js + React; перевела генерацию медиа на fal.ai.',
          'Сделала расчёт стоимости генерации в реальном времени и многосценовую генерацию видео с ключевыми кадрами и режимами text/image-to-video; регистрацию по email и онбординг-туры (NextStep.js).',
        ],
        stack: STACK.trueSpace,
        links: [LINKS.swois, LINKS.trueSpaceAi],
      },
      {
        role: 'Frontend-разработчик (Vue 3)',
        company: 'Tinder One (платформа знакомств), ScanLove',
        note: '',
        period: '08/2025 — 04/2026',
        current: false,
        items: [
          'Ключевой frontend-разработчик Tinder One (Vue 3 + TypeScript) — платформы знакомств с 400K+ загрузок и рейтингом 4,6/5 в RuStore.',
          'Сделала real-time чаты: личные на Socket.IO и групповые (клубы) на Laravel Reverb — собственный WebSocket-клиент с авторизацией приватных каналов, heartbeat и автопереподключением.',
          'Разработала раздел коротких видео Reels под ключ: загрузка, просмотр, сетка в профиле, редактирование и удаление (Swiper).',
          'Реализовала плавные свайп-анимации и обработку жестов на GSAP для мобильных и десктопа; внедрила push-уведомления (OneSignal) и установку PWA.',
          'Создала все 14 переиспользуемых composables и 50+ UI-компонентов; спроектировала 4 из 6 Pinia-сторов с выборочным сохранением состояния.',
        ],
        stack: STACK.tinder,
        links: [],
      },
      {
        role: 'Frontend-разработчик (Vue 3, Nuxt 3)',
        company: 'CSG Group',
        note: '',
        period: '05/2024 — 07/2025',
        current: false,
        items: [
          'В команде из 5 человек запустила 8 проектов на Vue 3, Nuxt 3 (SSR и SSG) и TypeScript — в основном SEO-оптимизированные интернет-магазины.',
          'Ключевые проекты: ювелирный интернет-магазин Veruschka и международный магазин женской одежды Embody World.',
          'Интегрировала REST и GraphQL API, работала со сложными потоками данных и асинхронным состоянием.',
          'Реализовала сценарии аутентификации и авторизации и защищённые маршруты (Vue Router).',
          'Верстала UI на Tailwind CSS и SCSS в тесной связке с дизайнерами.',
        ],
        stack: STACK.csg,
        links: [LINKS.veruschka, LINKS.embody, LINKS.encelade, LINKS.poshjewel, LINKS.cliphair, LINKS.ikc, LINKS.dba],
      },
      {
        role: 'Frontend-разработчик (React, TypeScript)',
        company: 'Финтех-платформа — Unicorn, Magelec',
        note: '',
        period: '01/2024 — 05/2024 · 08/2025 — 10/2025',
        current: false,
        items: [
          'Разрабатывала инвестиционную платформу на React 18 + TypeScript (~10 000 пользователей): акции, облигации, рефералы и рассрочка.',
          'Реализовала инвестиционные дашборды, портфели и финансовую аналитику с интерактивными графиками (Recharts) и real-time данными.',
          'Сделала реферальную систему под ключ: реферальные ссылки, QR-коды, трекинг и визуализация вознаграждений.',
          'Вела бизнес-логику и состояние на Effector; реализовала финансовые формы и сценарии верификации с валидацией и обработкой ошибок.',
          'Подработка 08–10/2025 (white-label Magelec): логика бронирования акций и оплаты в рассрочку, функция Mystery Box; модуль квалификаций пользователей в админке на MUI и доработка API на Node.js/Express.',
        ],
        stack: STACK.unicorn,
        links: [LINKS.unicorn],
      },
      {
        role: 'Frontend-разработчик (Vue 2, jQuery)',
        company: 'Спортивная платформа',
        note: 'Частичная занятость',
        period: '05/2022 — 05/2023 · 02/2024 — 01/2025',
        current: false,
        items: [
          'Разрабатывала и поддерживала портал регистрации на спортивные соревнования (Laravel): онлайн-оплата, электронные билеты со штрихкодом, статистика и интерактивный UI.',
          'Развивала легаси-кодовую базу на Vue 2; интегрировала API через Axios.',
          'Сделала таблицы с сортировкой, фильтрацией и экспортом (DataTables) для спортивной статистики и валидацию сложных форм.',
          '02/2024–01/2025: редизайн главной и UX корзины, промо кешбэка «Спортмастера» и адаптивные детальные страницы.',
        ],
        stack: STACK.sports,
        links: [LINKS.sports],
      },
      {
        role: 'Frontend-разработчик (React, 1C-Bitrix)',
        company: 'Kokos Group',
        note: '',
        period: '11/2021 — 01/2024',
        current: false,
        items: [
          'React + TypeScript (06/2023–01/2024, переход из команды 1C-Bitrix) — разрабатывала адаптивные веб-приложения (Hooks, Context API, Redux) с интеграцией REST API через Axios.',
          'Создавала переиспользуемые UI-компоненты и поддерживала единую дизайн-систему; стилизовала приложения на SCSS, Tailwind CSS и styled-components.',
          'HTML, CSS, 1C-Bitrix (11/2021–06/2023) — верстала UX/UI-макеты в pixel-perfect адаптивные страницы и интегрировала их в шаблоны сайтов и компонентов 1C-Bitrix.',
          'Поддерживала действующие сайты: ускорение загрузки, оптимизация производительности, кроссбраузерные исправления.',
        ],
        stack: STACK.kokos,
        links: [LINKS.morphe, LINKS.hardcode, LINKS.myglo, LINKS.avatariya, LINKS.alsi],
      },
    ],
    education: {
      title: 'Образование',
      degree: 'Прикладная информатика в экономике',
      school: 'Приднестровский государственный университет им. Т. Г. Шевченко, Рыбницкий филиал',
      period: '2009 — 2014',
    },
  },
  projects: {
    label: '// проекты',
    title: 'Избранные работы',
    sub: 'Коммерческие продукты, которые я сделала',
    open: 'Открыть',
    nda: 'NDA · закрытый проект',
    list: [
      {
        icon: '✦',
        title: 'SmileDent website',
        company: 'RocketSEO · 2026',
        desc: 'Многоязычный маркетинговый сайт сети стоматологических клиник. 20 роутов, 100+ компонентов, WCAG 2.2 AA, Lighthouse 97–98. Слой анимаций с интерактивным 3D-зубом на WebGL (GLSL raymarching-шейдер): плавные режимы «скан → план → лечение → результат», следование за курсором, адаптивное качество рендера по FPS и запасная статичная картинка.',
        tech: TECH.smileSite,
        href: '',
      },
      {
        icon: '◈',
        title: 'SmileDent patient cabinet',
        company: 'RocketSEO · 2026',
        desc: 'Личный кабинет пациента: авторизация, записи, планы лечения, документы, оплаты, чат, семейный доступ, магазин. Монорепозиторий с core-пакетом, общим с React Native.',
        tech: TECH.smileCabinet,
        href: '',
      },
      {
        icon: '⬡',
        title: 'Global Bar B2B platform',
        company: 'RocketSEO · 2026',
        desc: 'Закрытая B2B-витрина и админка для поставщика HoReCa: каталог, поиск, корзина, оформление заказа, заказы, счета, промо, новости, RO/RU. Админка на React + Apollo (форк Saleor Dashboard).',
        tech: TECH.globalBar,
        href: LINKS.globalBar.href,
      },
      {
        icon: '❋',
        title: 'Domora',
        company: 'RocketSEO · 2026',
        desc: 'Соцсеть с подписками для авторов и фанатов: real-time чат (редактирование, медиа, блокировки), оплаты, чаевые и tip menu, массовые рассылки, посты с водяными знаками, аналитика, вход через Google, 2FA, загрузки в vault.',
        tech: TECH.domora,
        href: '',
      },
      {
        icon: '◎',
        title: 'FJC CRM & Library',
        company: 'RocketSEO · 2026',
        desc: 'Образовательная CRM и цифровая библиотека для сети еврейских общин: workflow уроков (старт, передача, возврат, откат, переназначение), канбан и список с мультифильтрами и поиском, многоязычный редактор, генерация брендированных PDF уроков с помощью AI.',
        tech: TECH.fjc,
        href: LINKS.fjc.href,
      },
      {
        icon: '⟡',
        title: 'SWOIS',
        company: 'TrueSpace · 2026',
        desc: 'Платформа онлайн-сообществ и курсов в стиле Skool (~2 000 пользователей). Real-time мессенджер с нуля: личные и групповые чаты, реакции, статус прочтения, сторис, GSAP-анимации и свайп-жесты; опросы, новая лента и редактор постов.',
        tech: TECH.swois,
        href: LINKS.swois.href,
      },
      {
        icon: '✧',
        title: 'TrueSpace AI',
        company: 'TrueSpace · 2026',
        desc: 'AI-чат и платформа генерации медиа: 10+ моделей для изображений и видео (Veo, Kling, Seedance, GPT Image, Nano Banana), расчёт стоимости генерации в реальном времени, многосценовая генерация видео с ключевыми кадрами и режимами text/image-to-video.',
        tech: TECH.trueSpaceAi,
        href: LINKS.trueSpaceAi.href,
      },
      {
        icon: '♡',
        title: 'Tinder One',
        company: '2025 — 2026',
        desc: 'Платформа знакомств с 400K+ загрузок и рейтингом 4,6/5. Real-time чаты на Socket.IO и Laravel Reverb, короткие видео Reels, GSAP-анимации свайпов и жесты, push-уведомления и PWA.',
        tech: TECH.tinder,
        href: '',
      },
      {
        icon: '◐',
        title: 'HardCode Morphe',
        company: 'Kokos Group · HardCode',
        desc: 'Концепт сайта студии: морфящийся 3D-объект на первом экране на Three.js (WebGL), анимации при скролле, счётчики и графики на canvas. Написан руками с нуля, ещё до AI-инструментов.',
        tech: TECH.morphe,
        href: LINKS.morphe.href,
      },
    ],
  },
  contact: {
    label: '// контакты',
    title: 'Создадим что-то вместе',
    sub: 'Открыта к новым проектам, коллаборациям и творческим задачам',
    links: CONTACT_LINKS('Телефон'),
  },
  footer: {
    copy: '© 2026 Марина Прудыус. Сделано с React и любовью к анимации.',
  },
};

export const t = { en, ru };

export type Translations = typeof t;
export type Lang = keyof Translations;
