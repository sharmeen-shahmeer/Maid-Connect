import React, { useEffect, useState } from 'react';

const NAV_EVENT = 'maidconnect:navigate';

export function navigate(to: string) {
  if (to === window.location.pathname + window.location.search) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  window.history.pushState({}, '', to);
  window.dispatchEvent(new Event(NAV_EVENT));
  window.scrollTo({ top: 0 });
}

export function useLocation() {
  const read = () => ({
    pathname: window.location.pathname.replace(/\/+$/, '') || '/',
    search: window.location.search,
  });
  const [loc, setLoc] = useState(read);

  useEffect(() => {
    const update = () => setLoc(read());
    window.addEventListener('popstate', update);
    window.addEventListener(NAV_EVENT, update);
    return () => {
      window.removeEventListener('popstate', update);
      window.removeEventListener(NAV_EVENT, update);
    };
  }, []);

  return loc;
}

type LinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & { to: string };

export const Link: React.FC<LinkProps> = ({ to, onClick, children, ...rest }) => (
  <a
    href={to}
    onClick={(e) => {
      onClick?.(e);
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      navigate(to);
    }}
    {...rest}
  >
    {children}
  </a>
);

export const NAV_LINKS = [
  { label: 'Overview', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Why Choose Us', to: '/why-choose-us' },
  { label: 'Area Coverage', to: '/coverage' },
  { label: 'FAQs', to: '/faqs' },
  { label: 'Contact', to: '/contact' },
];
