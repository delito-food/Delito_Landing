"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { PLAY_STORE_URL } from "@/lib/site";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/#services" },
  { label: "For restaurants", href: "/partner" },
  { label: "Contact Us", href: "/#contact-us" },
];

/*
 * The phone menu is a native popover (popovertarget), so the button works from the first tap,
 * even while the page's scripts are still loading. The browser handles open, close and Escape;
 * the only script here closes the menu after a link is tapped.
 */
export default function Navbar() {
  const pathname = usePathname();
  const menu = useRef<HTMLDivElement>(null);
  const current = (href: string) => (href === pathname ? "page" : undefined);
  const closeMenu = () => {
    const el = menu.current;
    if (el && el.matches(":popover-open")) el.hidePopover();
  };

  return (
    <header className="wrap site-head">
      <nav className="nav" aria-label="Main">
        <Link href="/" className="nav-logo" aria-label="Delito home" onClick={closeMenu}>
          <Image src="/images/makeover/delito-icon.png" alt="Delito Foods logo" width={44} height={46} preload />
        </Link>
        <div className="nav-links">
          {navLinks.map((link) => (
            <Link key={link.label} href={link.href} aria-current={current(link.href)}>
              {link.label}
            </Link>
          ))}
        </div>
        <a className="btn btn-g nav-cta" href={PLAY_STORE_URL}>
          Download app
        </a>
        <button type="button" className="menu-btn" aria-label="Menu" aria-controls="mobile-menu" popoverTarget="mobile-menu">
          <svg className="menu-ico-open" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M4 9h16M4 15h16" />
          </svg>
          <svg className="menu-ico-close" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </nav>
      <div id="mobile-menu" ref={menu} className="menu-panel" popover="auto">
        {navLinks.map((link) => (
          <Link key={link.label} href={link.href} aria-current={current(link.href)} onClick={closeMenu}>
            {link.label}
          </Link>
        ))}
        <a className="btn btn-g" href={PLAY_STORE_URL} onClick={closeMenu}>
          Download app
        </a>
      </div>
    </header>
  );
}
