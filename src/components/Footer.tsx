import Link from "next/link";
import Image from "next/image";
import {
  BUSINESS_ADDRESS,
  FACEBOOK_URL,
  FSSAI,
  GSTIN,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  SUPPORT_EMAIL,
  WHATSAPP_URL,
} from "@/lib/site";

const pageLinks = [
  { label: "About Delito", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Restaurant partners", href: "/faq#restaurant-partners" },
  { label: "Delivery partners", href: "/faq#delivery-partners" },
  { label: "Legal", href: "/legal" },
  { label: "Verify a certificate", href: "/certificate" },
];

export default function Footer() {
  return (
    <footer className="wrap site-foot">
      <div className="foot">
        <Link href="/" aria-label="Delito home">
          <Image src="/images/makeover/delito-icon.png" alt="Delito" width={57} height={60} />
        </Link>
        <div className="foot-row">
          <a href={PHONE_TEL}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#187427" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
            </svg>
            {PHONE_DISPLAY}
          </a>
          <a href={`mailto:${SUPPORT_EMAIL}`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#187427" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M3 7l9 6 9-6" />
            </svg>
            {SUPPORT_EMAIL}
          </a>
          <a href={INSTAGRAM_URL}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#187427" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r=".6" fill="#187427" />
            </svg>
            @delitoeats
          </a>
        </div>
        <nav className="foot-row foot-links" aria-label="Footer">
          {pageLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="foot-bottom">
          <span>© 2026 Delito Foods</span>
          <div style={{ display: "flex", gap: "12px" }}>
            <a className="chip" href={INSTAGRAM_URL} aria-label="Delito on Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
              </svg>
            </a>
            <a className="chip" href={FACEBOOK_URL} aria-label="Delito on Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4A21 21 0 0 0 14.3 4.3c-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21z" />
              </svg>
            </a>
            <a className="chip" href={WHATSAPP_URL} aria-label="Message Delito on WhatsApp">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 20l1.4-4A8 8 0 1 1 8.5 19z" />
                <path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 2 .9c-.2 1.2-1.2 1.8-2.3 1.6C11 14.8 9 12.6 8.4 10.4 8.2 9.3 8.8 8.3 10 8.1l.9 2z" />
              </svg>
            </a>
          </div>
          <div className="foot-legal">
            <Link href="/legal/customer?tab=privacy">Privacy</Link>
            <Link href="/legal/customer?tab=terms">Terms</Link>
            <Link href="/refund-policy">Refund policy</Link>
          </div>
        </div>
        <div className="foot-reg">
          <span>GSTIN {GSTIN}</span>
          <span>FSSAI licence {FSSAI}</span>
          <span>{BUSINESS_ADDRESS}</span>
        </div>
        <p className="foot-credit" style={{ margin: 0 }}>Website by Anmol Upadhyay</p>
      </div>
    </footer>
  );
}
