import React from 'react';

// Simple 24px line icons, drawn as single paths.
const P = {
  home: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',
  receipt: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',
  cart: 'M3 4h2l2.4 11h10.2L20 7H6.2M9 20.5a.5.5 0 100-1 .5.5 0 000 1zM17 20.5a.5.5 0 100-1 .5.5 0 000 1z',
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6',
  search: 'M11 18a7 7 0 100-14 7 7 0 000 14zM21 21l-5-5',
  check: 'M5 12.5l4.5 4.5L19 7',
  x: 'M6 6l12 12M18 6L6 18',
  bell: 'M6 16v-5a6 6 0 1112 0v5l2 2H4zM10 21h4',
  truck: 'M2 6h11v10H2zM13 9h4l4 4v3h-8zM6.5 19a1.8 1.8 0 100-3.6 1.8 1.8 0 000 3.6zM17.5 19a1.8 1.8 0 100-3.6 1.8 1.8 0 000 3.6z',
  store: 'M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9c0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0',
  chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  chat: 'M4 5h16v11H9l-5 4z',
  qr: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v6h-4M14 18h2v2',
  pin: 'M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11zM12 12a2 2 0 100-4 2 2 0 000 4z',
  clock: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2',
  star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  power: 'M12 3v9M6.3 6.3a8 8 0 1011.4 0',
  logout: 'M10 4H5v16h5M15 8l4 4-4 4M19 12H9',
  nav: 'M3 11l18-8-8 18-2-8z',
  print: 'M7 8V3h10v5M7 17H4v-7h16v7h-3M7 14h10v7H7z',
  edit: 'M4 20h4L19 9l-4-4L4 16z',
  tool: 'M14 6a4 4 0 005 5l-9 9a2 2 0 01-3-3z',
  back: 'M15 6l-6 6 6 6',
  chevron: 'M9 6l6 6-6 6',
  volume: 'M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 010 6',
  mute: 'M4 9v6h4l5 4V5L8 9zM17 9l4 6M21 9l-4 6',
  card: 'M3 6h18v12H3zM3 10h18M7 15h3',
  wallet: 'M3 7h16v12H3zM3 7l2-3h12M16 13h3',
  dot: 'M12 12m-2 0a2 2 0 104 0 2 2 0 10-4 0',
};

export default function Icon({ name, size = 20, fill = false, className = '' }) {
  return (
    <svg className={'icon ' + className} width={size} height={size} viewBox="0 0 24 24"
      fill={fill ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.75"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={P[name] || P.dot} />
    </svg>
  );
}
