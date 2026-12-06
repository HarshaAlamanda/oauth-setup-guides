'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

const LINKS = [
  { href: '/', label: 'Library' },
  { href: '/methodology', label: 'Methodology' },
  { href: '/generate', label: 'Research any app' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const closeOnEscape = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  const active = (href: string) => href === '/' ? pathname === '/' : pathname?.startsWith(href);
  return (
    <header className="site-header">
      <div className="nav-inner">
        <Link href="/" className="brand-lockup" aria-label="APM Integration home">
          <span className="brand-mark"><Logo className="h-[19px] w-[19px]" /></span>
          <span className="brand-name">APM <span>Integration</span></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={`nav-link ${active(link.href) ? 'active' : ''}`} aria-current={active(link.href) ? 'page' : undefined}>
              {link.label}
            </Link>
          ))}
        </nav>
        <Link href="/generate" className="nav-cta">Start researching</Link>
        <button className="menu-toggle" type="button" onClick={() => setOpen((value) => !value)} aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      <div className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <nav aria-label="Mobile navigation">
          {LINKS.map((link) => <Link key={link.href} href={link.href} tabIndex={open ? 0 : -1} aria-current={active(link.href) ? 'page' : undefined} className={active(link.href) ? 'active' : ''}>{link.label}</Link>)}
        </nav>
      </div>
    </header>
  );
}
