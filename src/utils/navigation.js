export const NAV_LINKS = [
  { name: 'Home', id: 'home', path: '/' },
  { name: 'About', id: 'about', path: '/about' },
  { name: 'Skills', id: 'skills', path: '/skills' },
  { name: 'Projects', id: 'projects', path: '/projects' },
  { name: 'Certificates', id: 'certificates', path: '/certificates' },
  { name: 'Contact', id: 'contact', path: '/contact' },
];

const VALID_SECTIONS = new Set(NAV_LINKS.map((link) => link.id));

export function getPathForSection(sectionId) {
  return sectionId === 'home' ? '/' : `/${sectionId}`;
}

export function getSectionFromLocation(location = window.location) {
  const pathname = location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (VALID_SECTIONS.has(pathname)) {
    return pathname;
  }

  const hash = location.hash ? location.hash.slice(1).toLowerCase() : '';
  if (VALID_SECTIONS.has(hash)) {
    return hash;
  }

  return 'home';
}

let isProgrammaticScroll = false;
let programmaticScrollTimer = null;

export function isAutoScrolling() {
  return isProgrammaticScroll;
}

export function scrollToSection(sectionId, behavior = 'smooth') {
  const element = document.getElementById(sectionId);
  if (!element) return;

  isProgrammaticScroll = true;
  clearTimeout(programmaticScrollTimer);

  const y =
    sectionId === 'home'
      ? 0
      : Math.max(0, element.getBoundingClientRect().top + window.scrollY - 80);

  window.scrollTo({ top: y, behavior });

  programmaticScrollTimer = setTimeout(
    () => {
      isProgrammaticScroll = false;
    },
    behavior === 'smooth' ? 800 : 100
  );
}

export function navigateToSection(sectionId, { push = true, behavior = 'smooth' } = {}) {
  const targetSection = VALID_SECTIONS.has(sectionId) ? sectionId : 'home';
  const targetPath = getPathForSection(targetSection);

  if (window.location.pathname !== targetPath || window.location.hash) {
    const method = push ? 'pushState' : 'replaceState';
    window.history[method](null, '', targetPath);
  }

  window.dispatchEvent(new CustomEvent('sectionchange', { detail: targetSection }));
  scrollToSection(targetSection, behavior);
  return targetSection;
}

export function handleSectionLinkClick(event, sectionId, onNavigate) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }

  event.preventDefault();
  const targetSection = navigateToSection(sectionId);
  if (onNavigate) {
    onNavigate(targetSection);
  }
}
