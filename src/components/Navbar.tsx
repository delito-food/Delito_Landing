"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { PLAY_STORE_URL } from "@/lib/site";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/#services" },
  { label: "Contact Us", href: "/#contact-us" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const current = (href: string) => (href === pathname ? "page" : undefined);

  // While the phone menu is open: the page underneath stops scrolling and Escape closes the menu.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.classList.add("menu-open");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.classList.remove("menu-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="wrap site-head" data-open={open ? "" : undefined}>
      <nav className="nav" aria-label="Main">
        <Link href="/" className="nav-logo" aria-label="Delito home" onClick={() => setOpen(false)}>
          <Image src="/images/makeover/delito-icon.png" alt="Delito" width={44} height={46} preload />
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
        <button
          type="button"
          className="menu-btn"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M4 9h16M4 15h16" />
            </svg>
          )}
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="menu-panel">
          {navLinks.map((link) => (
            <Link key={link.label} href={link.href} aria-current={current(link.href)} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <a className="btn btn-g" href={PLAY_STORE_URL}>
            Download app
          </a>
        </div>
      )}
    </header>
  );
}
