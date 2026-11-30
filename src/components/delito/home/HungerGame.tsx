import Image from "next/image";
import Phone from "../Phone";

export default function HungerGame() {
  return (
    <section id="hunger-game" className="hg">
      <div className="wrap hg-grid">
        <div className="hg-copy">
          <p className="note hg-kicker">Har order, ek level.</p>
          <h2 className="h2" style={{ color: "#FFFFFF" }}>Order. Level up. Win rewards.</h2>
          <p className="lead" style={{ color: "rgba(255,255,255,.74)", maxWidth: "560px" }}>Every delivered order moves you one level up in the Hunger Game. Five orders, five rewards, and each one applies on its own at checkout.</p>
          <div className="quest-wrap">
            <div className="quest">
              <svg className="path" viewBox="0 0 100 120" preserveAspectRatio="none" aria-hidden="true">
                <path d="M8 88 C18 88 19 32 29 32 C39 32 40 88 50 88" fill="none" stroke="#00E676" strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
                <path d="M50 88 C60 88 61 32 71 32 C81 32 82 88 92 88" fill="none" stroke="rgba(255,255,255,.28)" strokeWidth="2.5" strokeDasharray="8 8" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
              </svg>
              <div className="qn lo" style={{ left: "8%" }}>
                <span className="qdot done">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#4A3300" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </span>
                <div>
                  <div className="qt">₹30 off</div>
                  <div className="qs">1st order, above ₹149</div>
                </div>
              </div>
              <div className="qn hi" style={{ left: "29%" }}>
                <span className="qdot done">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#4A3300" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </span>
                <div>
                  <div className="qt">Free delivery</div>
                  <div className="qs">2nd order</div>
                </div>
              </div>
              <div className="qn lo" style={{ left: "50%" }}>
                <span className="qdot now">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#00E676" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="9" width="18" height="12" rx="1.5" />
                    <path d="M3 13h18M12 9v12M12 9c-2-4-6-4-6-1.5S10 9 12 9zM12 9c2-4 6-4 6-1.5S14 9 12 9z" />
                  </svg>
                </span>
                <div>
                  <div className="qt" style={{ color: "#00E676" }}>Mystery coupon</div>
                  <div className="qs">You&apos;re here</div>
                </div>
              </div>
              <div className="qn hi" style={{ left: "71%" }}>
                <span className="qdot lock">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7A7A7A" strokeWidth="2.2" aria-hidden="true">
                    <rect x="5" y="11" width="14" height="10" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <div>
                  <div className="qt" style={{ color: "rgba(255,255,255,.6)" }}>Coupon applies itself</div>
                  <div className="qs">4th order</div>
                </div>
              </div>
              <div className="qn lo" style={{ left: "92%" }}>
                <span className="qdot lock">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7A7A7A" strokeWidth="2.2" aria-hidden="true">
                    <rect x="5" y="11" width="14" height="10" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <div>
                  <div className="qt" style={{ color: "rgba(255,255,255,.6)" }}>₹9 steal deal</div>
                  <div className="qs">An item up to ₹49 for ₹9</div>
                </div>
              </div>
            </div>
          </div>
          <p className="hg-foot">Open it from the Hunger Game coin next to the app&apos;s bottom bar.</p>
        </div>
        <div className="hg-art">
          <Phone screen="hunger" className="hg-phone" />
          <p className="hg-note note">
            Kuch meetha?
            <br />
            ₹9 mein!
          </p>
          <Image src="/images/makeover/dessert.webp" alt="A dessert plate with berries and cream" width={230} height={231} className="cut hg-samosa" />
        </div>
      </div>
    </section>
  );
}
