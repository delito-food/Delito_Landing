import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Phone from "@/components/delito/Phone";
import LiveOnView from "@/components/delito/LiveOnView";
import { Flip } from "@/components/delito/screens/VendorOrderScreen";
import { BOOK_VISIT_URL, FEATURED_RESTAURANTS, PHONE_DISPLAY, PHONE_TEL, SUPPORT_HOURS, WHATSAPP_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sell on Delito: List Your Restaurant or Food Stall in Hathras",
  description:
    "Run a restaurant, cafe or street food stall in Hathras? Book a free visit from the Delito team, take orders in two slides on the Delito Vendor app, get paid within 2 days and let Delito riders deliver.",
  alternates: {
    canonical: "/partner",
  },
};

const WHATSAPP_PARTNER = `${WHATSAPP_URL}?text=${encodeURIComponent("Hi Delito, I want to list my shop on Delito.")}`;

const BENEFITS = [
  {
    title: "Money in your bank in 2 days",
    text: "Payouts reach your bank account within 2 days of the order, so cash for tomorrow's stock is never stuck with us.",
  },
  {
    title: "Your menu, your prices",
    text: "Set your own prices, add discounts on your own dishes and mark an item sold out in one tap when it runs out.",
  },
  {
    title: "Your hours, your holidays",
    text: "Set your opening hours once, close for a festival or a holiday, or go offline for a busy hour at the counter.",
  },
  {
    title: "Offers that Delito pays for",
    text: "Discounts Delito runs, promo codes, coins and free delivery are funded by Delito. They never come out of your earning.",
  },
  {
    title: "Delivery is on us",
    text: "A Delito rider picks up from your counter. You cook and pack, we take it to the customer, who pays no delivery fee.",
  },
  {
    title: "In Hindi or English",
    text: "The Delito Vendor app works in Hindi and English, so anyone at your counter can take orders without training.",
  },
];

/* The four moments the vendor-app demo walks through. Keep them short: the phones tell the rest. */
const FLOW = [
  { title: "Order rings", text: "Even on a locked phone" },
  { title: "Slide to accept", text: "Pick a ready time, tap Accept" },
  { title: "Slide to mark ready", text: "The rider collects with a PIN" },
  { title: "Added to your earnings", text: "Your totals update on their own" },
];

const STEPS = [
  {
    title: "Book a team visit",
    text: "Pick a day and a time online. A Delito team member calls you to confirm and comes to your shop. It's free.",
  },
  {
    title: "Keep your documents ready",
    text: "FSSAI licence or registration, PAN, bank passbook, GSTIN if you are registered, and your menu card or price list.",
  },
  {
    title: "We sign you up at your shop",
    text: "In one visit we take your documents, shop photos and menu. We check the documents and put your menu on the app.",
  },
  {
    title: "Start taking orders",
    text: "Install the Delito Vendor app, log in with your phone number, go online and accept your first order.",
  },
];

const QUESTIONS = [
  {
    q: "Can a small stall or thela join?",
    a: "Yes. Restaurants, cafes, sweet shops, cloud kitchens and street food stalls can all sell on Delito, as long as you hold an FSSAI licence or registration for your business.",
  },
  {
    q: "Who decides my prices?",
    a: "You do. Your prices on Delito should include GST, and you can add your own discounts on any dish from the Delito Vendor app.",
  },
  {
    q: "When and how do I get paid?",
    a: "Within 2 days of the order, straight to your registered bank account. The Earnings screen in the Delito Vendor app shows what you made today, this week and this month.",
  },
  {
    q: "Who pays for the offers customers see?",
    a: "Delito does. If you choose to join a shared offer, only the share you agreed to is taken from that order, and it is shown as its own line.",
  },
  {
    q: "Do I need my own delivery staff?",
    a: "No. Delito riders collect orders from your counter and deliver them. You only need to accept the order and have it packed on time.",
  },
  {
    q: "Is GST registration required?",
    a: "Only if your business is registered under GST. If it is, we need your GSTIN during sign-up. If not, FSSAI and PAN are enough to start.",
  },
];

function Plus() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#187427" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <path className="v" d="M12 5v14" />
      <path d="M5 12h14" />
    </svg>
  );
}

export default function PartnerPage() {
  const half = Math.ceil(QUESTIONS.length / 2);
  const faqCols = [QUESTIONS.slice(0, half), QUESTIONS.slice(half)];

  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="wrap page-head">
          <div className="page-split">
            <div>
              <h1 className="h1">Run a restaurant or a food stall? Sell on Delito.</h1>
              <p className="lead">
                Reach hungry customers across Hathras without hiring a single delivery boy. Take orders on the Delito
                Vendor app in two slides, let our riders collect from your counter, and get your money within 2 days.
              </p>
              <div className="pt-cta">
                <a className="btn btn-g" href={BOOK_VISIT_URL}>
                  Book a team visit
                </a>
                <a className="btn btn-line" href={WHATSAPP_PARTNER}>
                  Message us on WhatsApp
                </a>
              </div>
              <p className="page-meta">
                Free visit to your shop. Prefer to talk? Call{" "}
                <a href={PHONE_TEL} style={{ color: "inherit", textDecoration: "underline" }}>
                  {PHONE_DISPLAY}
                </a>
                , {SUPPORT_HOURS}.
              </p>
            </div>
            <div className="page-art pt-hero">
              <Image
                src="/images/partner/partner-shop.webp"
                alt="A smiling Delito partner chef standing outside his shop with a Delito sign and a Good Food Good Mood board"
                width={678}
                height={648}
                className="cut pt-shop"
                preload
              />
              <div className="pt-pay">
                <span className="pt-pay-k">Payout</span>
                <span className="pt-pay-v">within 2 days</span>
                <span className="pt-pay-s">Straight to your bank account</span>
              </div>
              <p className="note pt-note1">Paisa 2 din mein, seedha bank mein</p>
            </div>
          </div>
        </section>

        {/* Partners already on Delito */}
        <section className="wrap sec pt-names-sec">
          <div className="pt-names-head">
            <h2 className="h2">Already cooking for Hathras on Delito</h2>
            <p className="lead">
              From momo carts to family restaurants, these are some of the 40+ local kitchens taking orders on the app
              today.
            </p>
          </div>
          <ul className="pt-names">
            {FEATURED_RESTAURANTS.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          <p className="note pt-note2">aur 30+ dukaanein, poore shehar mein</p>
        </section>

        {/* The Delito Vendor app: one order goes from ring to earnings as you scroll */}
        <section className="wrap sec" id="vendor-app">
          <LiveOnView className="pt-live" watch=".pt-stage">
            <div className="pt-app">
              <div className="pt-app-head">
                <div className="pt-app-id">
                  <Image src="/images/partner/delito-vendor-icon.webp" alt="Delito Vendor app icon" width={288} height={288} className="pt-app-icon" />
                  <div>
                    <p className="pt-app-name">Delito Vendor</p>
                    <p className="pt-app-sub">Your partner app</p>
                  </div>
                </div>
                <h2 className="h2 pt-app-title">
                  Your whole shop, <span>in one simple app</span>
                </h2>
              </div>

              <ol className="pt-flow">
                {FLOW.map((f, i) => (
                  <li key={f.title} className={`va pt-fs pt-fs${i + 1}`}>
                    <span className={`va pt-fs-dot pt-fs-dot${i + 1}`} aria-hidden="true">
                      {i + 1}
                    </span>
                    <span className="pt-fs-t">{f.title}</span>
                    <span className="pt-fs-s">{f.text}</span>
                  </li>
                ))}
              </ol>

              <div className="pt-stage">
                <Phone screen="vendorOrder" className="pt-ph" />
                <div className="pt-earn-wrap">
                  <div className="va pt-toast" aria-hidden="true">
                    <span>#K7Q2XD delivered</span>
                    <strong>+₹212</strong>
                  </div>
                  <div className="va pt-earn" role="img" aria-label="Earnings summary in the Delito Vendor app: what you earned this week, your orders and your average earning per order">
                    <p className="pt-earn-k">Earned this week</p>
                    <div className="pt-earn-v">
                      <Flip from="₹19,860" to="₹20,072" />
                    </div>
                    <div className="pt-earn-row">
                      <div>
                        <p className="pt-earn-l">Orders</p>
                        <Flip from="94" to="95" />
                      </div>
                      <div>
                        <p className="pt-earn-l">Average earning</p>
                        <p className="pt-earn-n">₹211</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </LiveOnView>
        </section>

        {/* What you get */}
        <section className="wrap sec">
          <div className="pt-why">
            <div className="pt-why-art">
              <Image
                src="/images/partner/partner-cook.webp"
                alt="A Delito partner chef tossing vegetables in a wok"
                width={598}
                height={628}
                className="pt-cook"
              />
              <p className="note pt-note3">Aap khana banaiye, baaki hum dekh lenge.</p>
            </div>
            <div>
              <h2 className="h2">Why Hathras kitchens choose Delito</h2>
              <p className="lead" style={{ marginTop: "16px", maxWidth: "560px" }}>
                Built around how a local kitchen actually runs: busy evenings, cash needed for tomorrow&apos;s stock, and
                no time for paperwork.
              </p>
              <div className="rules pt-rules">
                {BENEFITS.map((b) => (
                  <div className="rule" key={b.title}>
                    <h3>{b.title}</h3>
                    <p>{b.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* How to get listed */}
        <section className="wrap sec" id="get-listed">
          <div className="pt-how">
            <div>
              <h2 className="h2">How to get listed</h2>
              <p className="lead" style={{ marginTop: "16px", maxWidth: "520px" }}>
                Four steps, and our team does most of the work with you at your shop.
              </p>
              <ol className="steps pt-steps">
                {STEPS.map((s, i) => (
                  <li className="step" key={s.title}>
                    <span className="step-n" aria-hidden="true">
                      {i + 1}
                    </span>
                    <div>
                      <p className="step-t">{s.title}</p>
                      <p className="step-s">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <a className="btn btn-g" href={BOOK_VISIT_URL} style={{ marginTop: "32px" }}>
                Book a team visit
              </a>
            </div>
            <div className="pt-how-art">
              <Image
                src="/images/partner/partner-tablet.webp"
                alt="A Delito partner chef pointing at the Delito app on a tablet"
                width={650}
                height={572}
                className="pt-tablet"
              />
            </div>
          </div>
        </section>

        {/* Questions */}
        <section className="wrap sec" style={{ paddingTop: "24px" }}>
          <h2 className="h2" style={{ marginBottom: "36px" }}>Questions partners ask us</h2>
          <div className="faq">
            {faqCols.map((col, ci) => (
              <div className="faq-col" key={ci}>
                {col.map((item, i) => (
                  <details className="qa" key={item.q} open={ci === 0 && i === 0}>
                    <summary className="qa-q">
                      {item.q}
                      <Plus />
                    </summary>
                    <p className="qa-a">{item.a}</p>
                  </details>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* Closing band */}
        <section className="wrap sec pt-end-sec">
          <div className="band pt-band">
            <div className="pt-band-copy">
              <h2>Want to be a part of Delito?</h2>
              <p>
                Book a team visit and someone from Delito comes to your shop to sign you up, free. Prefer to talk? Call or
                WhatsApp {PHONE_DISPLAY}, {SUPPORT_HOURS}.
              </p>
              <div className="band-actions" style={{ marginTop: "28px" }}>
                <a className="btn btn-w" href={BOOK_VISIT_URL}>
                  Book a team visit
                </a>
                <a className="btn btn-o" href={WHATSAPP_PARTNER}>
                  WhatsApp us
                </a>
              </div>
            </div>
            <Image
              src="/images/partner/partner-onboarded.webp"
              alt="A Delito partner chef giving a thumbs up next to a Vendor Onboarded message"
              width={628}
              height={557}
              className="pt-onboarded"
            />
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
