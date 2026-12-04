// Jeu d'icônes SVG inline (aucune dépendance externe).
const paths = {
  phone: <path d="M6 3 3.8 5c-2 2 1 7.3 5.4 11.7s8.7 5.4 10.5 3.8l1.6-2-4.5-3.2-2.2 1.5c-2.8-1.1-6.2-4.6-7.1-7l1.6-2.2L6 3Z" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 6v6l4 2" /></>,
  coins: <><ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v11c0 4 14 4 14 0V6M5 11c0 4 14 4 14 0" /></>,
  card: <><rect x="2.5" y="5" width="19" height="14" rx="2" /><path d="M3 10h18M6 15h4" /></>,
  facebook: <path fill="currentColor" stroke="none" d="M14.2 22v-9h3l.5-3.5h-3.5V7.3c0-1 .3-1.7 1.7-1.7h1.9V2.5c-.4-.1-1.5-.2-2.8-.2-2.8 0-4.6 1.7-4.6 4.8v2.4H7.3V13h3.1v9Z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  tiktok: <path fill="currentColor" stroke="none" d="M15.3 2h-3.5v13.7a3 3 0 1 1-2.6-3v-3.5a6.5 6.5 0 1 0 6.1 6.5V8.8a8.4 8.4 0 0 0 5.2 1.8V7.1A5.2 5.2 0 0 1 15.3 2Z" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>,
  bag: <><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  trash: <><path d="M4 7h16M10 11v6M14 11v6" /><path d="M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3" /></>,
  x: <path d="M6 6l12 12M18 6 6 18" />,
  menu: <path d="M4 7h16M4 12h16M4 17h10" />,
  arrowRight: <path d="M5 12h14m-5-6 6 6-6 6" />,
  arrowLeft: <path d="M19 12H5m5-6-6 6 6 6" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  mapPin: <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  truck: <><path d="M3 6h11v10H3zM14 9h4l3 3.5V16h-7" /><circle cx="7" cy="17.5" r="1.8" /><circle cx="17.5" cy="17.5" r="1.8" /></>,
  leaf: <><path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15" /><path d="M5 19 13 11" /></>,
  chef: <><path d="M7 14.5A4 4 0 0 1 8 6.6a4.5 4.5 0 0 1 8 0 4 4 0 0 1 1 7.9V20H7v-5.5Z" /><path d="M7 17h10" /></>,
  award: <><circle cx="12" cy="9" r="5.5" /><path d="m9 14-1.5 7L12 18.5 16.5 21 15 14" /></>,
  heart: <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z" />,
  croissant: <><path d="M4.5 15.5C3 12 5 7 9 5.5c1.6 2.5 1.6 7.5-.5 11-1.6.6-3.2.4-4-1Z" /><path d="M19.5 15.5C21 12 19 7 15 5.5c-1.6 2.5-1.6 7.5.5 11 1.6.6 3.2.4 4-1Z" /><path d="M9 5.5c2-1 4-1 6 0" /></>,
  cupcake: <><path d="M5 12h14l-2 8H7l-2-8Z" /><path d="M6 12a4 4 0 0 1 3-6 3.5 3.5 0 0 1 6 0 4 4 0 0 1 3 6" /><path d="M10 12l.5 8M14 12l-.5 8" /></>,
  crepe: <><ellipse cx="12" cy="8" rx="8" ry="2.5" /><path d="M4 8v3c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5V8M4 11v3c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5v-3" /></>,
  burger: <><path d="M4 11a8 6 0 0 1 16 0H4Z" /><path d="M3.5 14.5h17M5 18h14a1 1 0 0 0 1-1v-.5H4v.5a1 1 0 0 0 1 1Z" /></>,
  box: <><path d="M3.5 8 12 4l8.5 4v8L12 20l-8.5-4V8Z" /><path d="M3.5 8 12 12l8.5-4M12 12v8" /></>,
  cup: <><path d="M6 8h12l-1.2 12H7.2L6 8Z" /><path d="M5 8h14M13 8l2-5 3 1" /></>,
  sparkle: <path d="M12 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7Z" />,
  instagram: <><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".6" fill="currentColor" /></>,
  globe: <><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.5 2.6 3.6 5.3 3.6 8.5s-1.1 5.9-3.6 8.5c-2.5-2.6-3.6-5.3-3.6-8.5S9.5 6.1 12 3.5Z" /></>,
  note: <><path d="M5 4h10l4 4v12H5V4Z" /><path d="M9 12h6M9 16h4" /></>,
};

export default function Icon({ name, size = 20, className = '', strokeWidth = 1.7, ...rest }) {
  if (name === 'whatsapp') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" {...rest}>
        <path d="M12.04 2.5a9.4 9.4 0 0 0-8.1 14.2L2.6 21.5l4.9-1.3a9.4 9.4 0 1 0 4.54-17.7Zm0 17.2a7.8 7.8 0 0 1-4-1.1l-.3-.17-2.9.76.78-2.83-.19-.3a7.8 7.8 0 1 1 6.6 3.64Zm4.3-5.85c-.24-.12-1.4-.69-1.62-.77-.22-.08-.38-.12-.54.12-.16.24-.62.77-.76.93-.14.16-.28.18-.52.06a6.4 6.4 0 0 1-3.2-2.8c-.24-.42.24-.39.69-1.29.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46a.9.9 0 0 0-.64.3 2.7 2.7 0 0 0-.84 2c0 1.18.86 2.32.98 2.48.12.16 1.7 2.6 4.12 3.64 1.53.66 2.13.72 2.9.6.47-.07 1.4-.57 1.6-1.12.2-.55.2-1.02.14-1.12-.06-.1-.22-.16-.46-.28Z" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" {...rest}>
      {paths[name]}
    </svg>
  );
}
