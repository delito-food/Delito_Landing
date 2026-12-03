import Image from "next/image";
import Phone from "../Phone";
import { PLAY_STORE_URL } from "@/lib/site";

export default function Hero() {
  return (
    <section className="wrap">
      <div className="hero">
        <div className="hero-copy">
          <h1 className="h1">
            <span
              style={{
                display: "block",
                fontSize: "18px",
                fontWeight: 700,
                fontStretch: "100%",
                letterSpacing: "0",
                lineHeight: 1.3,
                color: "#187427",
                marginBottom: "14px",
              }}
            >
              Delito · Food delivery app in Hathras
            </span>
            Same food.
            <br />
            Smaller bill.
          </h1>
          <p className="lead" style={{ maxWidth: "520px" }}>Order from the Hathras restaurants you already love, with no delivery fee and no platform fee. Once the rider picks up your food, it reaches you in about 10 minutes.</p>
          <div className="hero-cta">
            <a className="badge d-only" href={PLAY_STORE_URL}>
              <Image src="/images/makeover/google-play-badge.png" alt="Get it on Google Play" width={180} height={53} preload />
            </a>
            <a className="pill m-only" href={PLAY_STORE_URL}>
              Get it on Google Play
            </a>
            <span className="note hero-note">Pehli baar? Cash on delivery chalega.</span>
          </div>
        </div>
        <div className="hero-art">
          <Phone screen="home" className="hero-phone" threeD />
          <div className="bill-note note">
            <span>₹98 bache!</span>
            <svg width="74" height="54" viewBox="0 0 74 54" fill="none" stroke="#187427" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ margin: "2px 0 0 40px" }}>
              <path d="M6 4c22 4 40 16 50 40" />
              <path d="M44 40l13 6 3-14" />
            </svg>
          </div>
          <div className="bill num" role="img" aria-label="Paneer Butter Masala costs 280 rupees on other apps and 182 rupees on Delito">
            <div style={{ fontWeight: "700", fontSize: "17px", lineHeight: "1.25" }}>Paneer Butter Masala</div>
            <div style={{ fontSize: "13px", color: "#4E5F50", marginTop: "2px" }}>Same restaurant, same portion</div>
            <div style={{ height: "1px", background: "#E5E9E1", margin: "12px 0 4px" }} />
            <div className="bill-row">
              <span style={{ fontSize: "14px", color: "#4E5F50" }}>On other apps</span>
              <span style={{ fontSize: "18px", color: "#C8372D", textDecoration: "line-through" }}>₹280</span>
            </div>
            <div className="bill-row">
              <span style={{ fontSize: "14px", fontWeight: "600" }}>On Delito</span>
              <span style={{ fontSize: "28px", fontWeight: "800", color: "#187427", fontStretch: "108%" }}>₹182</span>
            </div>
            <div style={{ borderTop: "1.5px dashed #C9D6C3", margin: "6px 0 2px" }} />
            <div className="bill-row" style={{ padding: "4px 0", fontSize: "13px", color: "#4E5F50" }}>
              <span>Delivery fee</span>
              <span>₹0</span>
            </div>
            <div className="bill-row" style={{ padding: "4px 0", fontSize: "13px", color: "#4E5F50" }}>
              <span>Platform fee</span>
              <span>₹0</span>
            </div>
          </div>
          <Image src="/images/makeover/paneer-butter-masala.webp" alt="A bowl of paneer butter masala" width={276} height={184} className="cut hero-bowl" preload />
        </div>
      </div>
    </section>
  );
}
