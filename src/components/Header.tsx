'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/chatbot', label: 'Chatbot' },
  { href: '/automation', label: 'Automation' },
  { href: '/machine-learning', label: 'Machine Learning' },
  { href: '/agents', label: 'Agents' },
  { href: '/insights', label: 'Insights' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const hdr = headerRef.current;
    if (!hdr) return;
    const onScroll = () => hdr.classList.toggle('scrolled', window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function openMenu() {
    mobileNavRef.current?.classList.add('open');
    if (hamburgerRef.current) hamburgerRef.current.textContent = '✕';
  }
  function closeMenu() {
    mobileNavRef.current?.classList.remove('open');
    if (hamburgerRef.current) hamburgerRef.current.textContent = '☰';
  }

  return (
    <>
      <header className="gt-header" id="gt-header" ref={headerRef}>
        <div className="gt-header-inner">
          <Link href="/" className="gt-logo">
            <Image src="/assets/logo.svg" width={28} height={28} alt="GenAITech" style={{ display: 'block' }} />
            <span className="gt-logo-text">GenAITech</span>
          </Link>
          <nav>
            <ul className="gt-nav">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className={`gt-nav-link${pathname === href ? ' active' : ''}`}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="gt-header-right">
            <span className="gt-header-status">◉ HASSELT · BE</span>
            <a href="https://calendly.com/waqarazmatsumeenzai/30min?hide_event_type_details=1&hide_gdpr_banner=1" target="_blank" rel="noopener" className="gt-btn gt-btn-primary gt-btn-sm">Book →</a>
          </div>
          <button className="gt-hamburger" id="gt-hamburger" type="button" aria-label="Menu" ref={hamburgerRef} onClick={openMenu}>☰</button>
        </div>
      </header>

      <nav className="gt-mobile-nav" id="gt-mobile-nav" ref={mobileNavRef as React.RefObject<HTMLElement>}>
        {navLinks.map(({ href, label }) => (
          <Link key={href} href={href} onClick={closeMenu}>{label}</Link>
        ))}
        <a href="https://calendly.com/waqarazmatsumeenzai/30min" target="_blank" rel="noopener" className="gt-btn gt-btn-primary gt-btn-md" onClick={closeMenu}>Book a meeting →</a>
      </nav>
    </>
  );
}
