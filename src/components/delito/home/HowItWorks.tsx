import Image from "next/image";
import type { CSSProperties } from "react";

const CATS = ["biryani", "pizza", "momos-noodles", "south-indian-thali", "dessert"];

/* An Indian highway milestone: white stone, green cap, step number where the kilometres would be. */
function Milestone({ n }: { n: number }) {
  return (
    <svg className="rs-pin" width="66" height="95" viewBox="0 0 54 78" aria-label={`Step ${n}`} role="img">
      <ellipse cx="27" cy="75" rx="24" ry="3" fill="rgba(14,63,24,.18)" />
      <path d="M4 74V27a23 23 0 0 1 46 0v47z" fill="#fff" stroke="#0E3F18" strokeWidth="2" />
      <path d="M5 31v-4a22 22 0 0 1 44 0v4z" fill="#187427" />
      <text x="27" y="22" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#FFCC00" letterSpacing=".6">DELITO</text>
      <text x="27" y="58" textAnchor="middle" fontSize="26" fontWeight="800" fill="#0E3F18">{n}</text>
      <text x="27" y="69" textAnchor="middle" fontSize="7" fontWeight="700" fill="#4E5F50" letterSpacing=".4">KADAM</text>
    </svg>
  );
}

export default function HowItWorks() {
  return (
    <section className="wrap sec" style={{ paddingTop: "24px" }}>
      <div className="sec-head center" style={{ maxWidth: "720px", marginBottom: "24px" }}>
        <h2 className="h2">From craving to doorstep in four steps</h2>
      </div>
      <div className="route">
        <svg className="route-road" viewBox="0 0 1300 680" preserveAspectRatio="none" aria-hidden="true">
          <path className="road-edge" d="M0,440 C25,439 95,435 150,432 C205,429 255,437 330,420 C405,403 510,328 600,330 C690,332 783,427 870,430 C957,433 1048,360 1120,350 C1192,340 1270,368 1300,372" />
          <path className="road-base" d="M0,440 C25,439 95,435 150,432 C205,429 255,437 330,420 C405,403 510,328 600,330 C690,332 783,427 870,430 C957,433 1048,360 1120,350 C1192,340 1270,368 1300,372" />
          <path className="road-line" d="M0,440 C25,439 95,435 150,432 C205,429 255,437 330,420 C405,403 510,328 600,330 C690,332 783,427 870,430 C957,433 1048,360 1120,350 C1192,340 1270,368 1300,372" />
        </svg>
        <Image src="/images/makeover/partner-store.webp" alt="A Delito partner food shop in Hathras" width={180} height={173} className="cut route-start" />
        <p className="note route-start-note">Dukaan se</p>
        <ol className="route-steps">
          <li className="rs up" style={{ "--x": "25.38%", "--y": "420px" } as CSSProperties}>
            <Milestone n={1} />
            <div className="rs-body">
              <div className="step-t">Search a dish or a restaurant</div>
              <div className="step-s">Type it, or tap the mic and say it.</div>
              <div className="rw rw-search">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4E5F50" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M20 20l-4-4" />
                </svg>
                <span>Search &ldquo;biryani&rdquo;</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#187427" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true" style={{ marginLeft: "auto" }}>
                  <rect x="9" y="3" width="6" height="11" rx="3" />
                  <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
                </svg>
              </div>
              <div className="rw-cats" aria-hidden="true">
                {CATS.map((c) => (
                  <Image key={c} src={`/images/makeover/${c}.webp`} alt={c.replace(/-/g, " ")} width={46} height={46} />
                ))}
              </div>
            </div>
          </li>
          <li className="rs down" style={{ "--x": "46.15%", "--y": "330px" } as CSSProperties}>
            <Milestone n={2} />
            <div className="rs-body">
              <div className="step-t">Add to cart and see the full bill</div>
              <div className="step-s">No fees show up later at checkout.</div>
              <div className="rw rw-bill">
                <div>
                  <span>Item total</span>
                  <span>₹242</span>
                </div>
                <div>
                  <span>Delivery fee</span>
                  <b>₹0</b>
                </div>
                <div>
                  <span>Platform fee</span>
                  <b>₹0</b>
                </div>
              </div>
            </div>
          </li>
          <li className="rs up" style={{ "--x": "66.92%", "--y": "430px" } as CSSProperties}>
            <Milestone n={3} />
            <div className="rs-body">
              <div className="step-t">Pay by UPI or cash</div>
              <div className="step-s">UPI payments are secured by Razorpay.</div>
              <div className="rw-pay">
                <span className="rw rw-chip on">UPI</span>
                <span className="rw rw-chip">Cash on delivery</span>
              </div>
            </div>
          </li>
          <li className="rs down" style={{ "--x": "86.15%", "--y": "350px" } as CSSProperties}>
            <Milestone n={4} />
            <div className="rs-body">
              <div className="step-t">Track your rider to the door</div>
              <div className="step-s">Share the 4-digit OTP when the food arrives.</div>
              <div className="rw-otp" aria-label="Example OTP 4 8 2 1">
                {["4", "8", "2", "1"].map((n, i) => (
                  <span key={i} className="rw">
                    {n}
                  </span>
                ))}
              </div>
            </div>
          </li>
        </ol>
        <div className="route-end">
          <span className="route-home" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />
            </svg>
          </span>
          <span className="note">Aapke darwaze tak</span>
        </div>
        <div className="route-rider" aria-hidden="true">
          <Image src="/images/makeover/rider-side.webp" alt="Delito rider on the way" width={150} height={108} />
        </div>
      </div>
      <div id="contact-us" className="support">
        <span className="support-note note">Koi bot nahi.</span>
        <div className="support-copy">
          <h3 className="support-title">Something wrong with an order? Call us.</h3>
          <p className="support-text">A person from the Delito team picks up, every day from 9 AM to 10 PM. No chatbot.</p>
        </div>
        <div className="support-actions">
          <a className="support-num num" href="tel:+917417548430">+91 74175 48430</a>
          <div className="support-btns">
            <a className="btn btn-w" href="tel:+917417548430">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
              </svg>
              Call support
            </a>
            <a className="btn btn-o" href="https://wa.me/917417548430">WhatsApp us</a>
          </div>
        </div>
        <Image src="/images/makeover/delito-rider-mascot.webp" alt="Delito support mascot" width={190} height={295} className="support-mascot" />
      </div>
    </section>
  );
}
