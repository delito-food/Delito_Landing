/* HungerScreen, ported from the design canvas. Static markup: sizes are in screen pixels (360 x 800). */
import Image from "next/image";

export default function HungerScreen() {
  return (
    <div style={{ position: "relative", width: "360px", height: "800px", overflow: "hidden", background: "#0D1B0E", fontFamily: "var(--font-roboto)", color: "#FFFFFF", fontVariantNumeric: "tabular-nums" }}>
      <Image src="/images/makeover/hunger-game-bg.jpg" alt="" width={360} height={704} style={{ position: "absolute", left: "0", top: "96px", width: "360px", height: "704px", objectFit: "cover", opacity: ".25" }} />
      <div style={{ position: "absolute", left: "0", top: "96px", right: "0", bottom: "0", background: "linear-gradient(180deg, rgba(13,27,14,.7), rgba(10,42,14,.5), rgba(13,27,14,.85))" }} />
      <svg width="360" height="704" viewBox="0 0 360 704" aria-hidden="true" style={{ position: "absolute", left: "0", top: "96px", opacity: ".3" }}>
        <g>
          <circle cx="36" cy="106" r="12" fill="rgba(0,230,118,.08)" />
          <circle cx="36" cy="106" r="3" fill="rgba(0,230,118,.5)" />
          <circle cx="306" cy="56" r="8" fill="rgba(255,215,64,.06)" />
          <circle cx="306" cy="56" r="2" fill="rgba(255,215,64,.4)" />
          <circle cx="90" cy="282" r="8" fill="rgba(255,215,64,.06)" />
          <circle cx="90" cy="282" r="2" fill="rgba(255,215,64,.4)" />
          <circle cx="324" cy="246" r="12" fill="rgba(0,230,118,.08)" />
          <circle cx="324" cy="246" r="3" fill="rgba(0,230,118,.5)" />
          <circle cx="54" cy="458" r="12" fill="rgba(0,230,118,.08)" />
          <circle cx="54" cy="458" r="3" fill="rgba(0,230,118,.5)" />
          <circle cx="270" cy="492" r="8" fill="rgba(255,215,64,.06)" />
          <circle cx="270" cy="492" r="2" fill="rgba(255,215,64,.4)" />
        </g>
      </svg>
      <div style={{ position: "absolute", left: "0", top: "0", right: "0", height: "96px", background: "rgba(10,26,12,.95)", boxSizing: "border-box", padding: "32px 4px 0", display: "flex", alignItems: "center", zIndex: "2" }}>
        <span style={{ width: "48px", height: "48px", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 11H7.8l5.6-5.6L12 4l-8 8 8 8 1.4-1.4L7.8 13H20z" fill="#FFFFFF" />
          </svg>
        </span>
        <span style={{ marginLeft: "8px", fontSize: "20px", fontWeight: "800", fontStyle: "italic", letterSpacing: "1.5px", textShadow: "0 2px 10px rgba(255,215,64,.5)" }}>Hunger Game</span>
        <span style={{ marginLeft: "10px", padding: "4px 10px", borderRadius: "12px", background: "rgba(0,230,118,.15)", boxShadow: "inset 0 0 0 1px rgba(0,230,118,.4)", fontSize: "12px", fontWeight: "700", color: "#FFD740" }}>★ 2/5</span>
      </div>
      <div style={{ position: "relative", zIndex: "1", paddingTop: "112px" }}>
        <div style={{ margin: "0 16px", borderRadius: "22px", background: "linear-gradient(135deg, #1B5E20, #2E7D32 35%, #388E3C 65%, #1B5E20)", boxShadow: "0 12px 24px rgba(0,0,0,.4), inset 0 0 0 1px rgba(0,230,118,.22)", padding: "20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ width: "50px", height: "50px", borderRadius: "50%", background: "rgba(255,215,64,.1)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
              <Image src="/images/makeover/biryani.webp" alt="" width={40} height={40} style={{ width: "40px", height: "40px" }} />
            </span>
            <div>
              <div style={{ fontSize: "11px", fontWeight: "700", color: "#FFD740", letterSpacing: "4px" }}>D E L I T O</div>
              <div style={{ fontFamily: "var(--font-serif)", fontSize: "28px", fontWeight: "900", letterSpacing: "2px", lineHeight: "1.1", background: "linear-gradient(90deg, #FFD700, #FFA500, #FF8C00)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>HUNGER GAME</div>
            </div>
          </div>
          <div style={{ fontSize: "12px", fontStyle: "italic", color: "rgba(255,255,255,.7)", marginTop: "4px" }}>Order. Level Up. Win Rewards.</div>
          <div style={{ marginTop: "18px", borderRadius: "14px", background: "rgba(255,255,255,.08)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,.12)", padding: "14px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontSize: "10px", fontWeight: "800", color: "rgba(255,255,255,.7)", letterSpacing: "2px" }}>PROGRESS</span>
              <span style={{ padding: "3px 10px", borderRadius: "8px", background: "rgba(255,215,64,.15)", fontSize: "12px", fontWeight: "700", color: "#FFD740" }}>2 of 5 orders</span>
            </div>
            <div style={{ display: "flex", gap: "4px", marginTop: "10px" }}>
              <span style={{ flex: "1", height: "10px", borderRadius: "5px", background: "linear-gradient(90deg, #00E676, #FFD740)" }} />
              <span style={{ flex: "1", height: "10px", borderRadius: "5px", background: "linear-gradient(90deg, #00E676, #FFD740)" }} />
              <span style={{ flex: "1", height: "10px", borderRadius: "5px", background: "rgba(255,255,255,.08)" }} />
              <span style={{ flex: "1", height: "10px", borderRadius: "5px", background: "rgba(255,255,255,.08)" }} />
              <span style={{ flex: "1", height: "10px", borderRadius: "5px", background: "rgba(255,255,255,.08)" }} />
            </div>
          </div>
        </div>
        <div style={{ margin: "12px 16px 0", borderRadius: "14px", background: "rgba(124,77,255,.08)", boxShadow: "inset 0 0 0 1px rgba(124,77,255,.25)", padding: "12px 16px", display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ width: "38px", height: "38px", borderRadius: "50%", background: "rgba(124,77,255,.14)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 6h-2.2A3 3 0 0 0 12 3.5 3 3 0 0 0 6.2 6H4a2 2 0 0 0-2 2v3h20V8a2 2 0 0 0-2-2zM3 13v7a1 1 0 0 0 1 1h7v-8zm10 8h7a1 1 0 0 0 1-1v-7h-8z" fill="#B39DFF" />
            </svg>
          </span>
          <span style={{ flex: "1", fontSize: "13px", color: "rgba(255,255,255,.9)" }}>Next: Earn a mystery coupon</span>
        </div>
        <div style={{ textAlign: "center", marginTop: "24px", fontSize: "13px", fontWeight: "800", color: "#B0BEC5", letterSpacing: "3px" }}>YOUR QUEST MAP</div>
        <div style={{ position: "relative", height: "420px", marginTop: "8px" }}>
          <svg width="360" height="420" viewBox="0 0 360 420" aria-hidden="true" style={{ position: "absolute", left: "0", top: "0" }}>
            <path d="M120 64 C132 127 228 141 240 204" fill="none" stroke="rgba(0,230,118,.12)" strokeWidth="18" strokeLinecap="round" />
            <path d="M120 64 C132 127 228 141 240 204" fill="none" stroke="#00E676" strokeWidth="4" strokeLinecap="round" />
            <path d="M240 204 C228 267 132 281 120 344" fill="none" stroke="rgba(0,230,118,.35)" strokeWidth="3" strokeDasharray="12 8" strokeLinecap="round" />
            <path d="M120 344 C132 380 200 400 220 420" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="3" strokeDasharray="12 8" strokeLinecap="round" />
          </svg>
          <div style={{ position: "absolute", left: "68px", top: "12px", width: "104px", height: "104px", borderRadius: "50%", background: "radial-gradient(circle, rgba(242,181,11,.22), transparent 70%)" }} />
          <div style={{ position: "absolute", left: "80px", top: "24px", width: "80px", height: "80px", borderRadius: "50%", background: "#1A2A1A", boxShadow: "inset 0 0 0 2.5px #F2B50B", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="36" height="36" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M21.4 11.6l-9-9A2 2 0 0 0 11 2H4a2 2 0 0 0-2 2v7c0 .6.2 1.1.6 1.4l9 9c.4.4.9.6 1.4.6s1-.2 1.4-.6l7-7c.4-.4.6-.9.6-1.4s-.2-1-.6-1.4zM5.5 7a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z" fill="#F2B50B" />
            </svg>
          </div>
          <span style={{ position: "absolute", left: "140px", top: "22px", width: "24px", height: "24px", borderRadius: "50%", background: "#00E676", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z" fill="#0D1B0E" />
            </svg>
          </span>
          <div style={{ position: "absolute", left: "45px", top: "120px", width: "150px", borderRadius: "12px", background: "rgba(26,42,26,.92)", boxShadow: "inset 0 0 0 1px rgba(242,181,11,.3)", padding: "8px 12px", textAlign: "center", boxSizing: "border-box" }}>
            <div style={{ fontSize: "13px", fontWeight: "800", color: "#FFFFFF" }}>₹30 OFF</div>
            <div style={{ fontSize: "9px", color: "#B0BEC5", marginTop: "2px" }}>Flat ₹30 off on 1st order (min ₹149)</div>
          </div>
          <div style={{ position: "absolute", left: "188px", top: "152px", width: "104px", height: "104px", borderRadius: "50%", background: "radial-gradient(circle, rgba(72,161,17,.25), transparent 70%)" }} />
          <div style={{ position: "absolute", left: "200px", top: "164px", width: "80px", height: "80px", borderRadius: "50%", background: "#1A2A1A", boxShadow: "inset 0 0 0 2.5px #48A111", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="38" height="38" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19 7c0-1.1-.9-2-2-2h-3v2h3v2.6L13.5 14H10V9H6c-2.2 0-4 1.8-4 4v3h2a3 3 0 0 0 6 0h4.5L19 10.4zM7 17a1 1 0 1 1 0-2 1 1 0 0 1 0 2zM5 6h5v2H5zm14 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm0 4a1 1 0 1 1 0-2 1 1 0 0 1 0 2z" fill="#48A111" />
            </svg>
          </div>
          <span style={{ position: "absolute", left: "260px", top: "162px", width: "24px", height: "24px", borderRadius: "50%", background: "#00E676", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z" fill="#0D1B0E" />
            </svg>
          </span>
          <div style={{ position: "absolute", left: "165px", top: "260px", width: "150px", borderRadius: "12px", background: "rgba(26,42,26,.92)", boxShadow: "inset 0 0 0 1px rgba(72,161,17,.35)", padding: "8px 12px", textAlign: "center", boxSizing: "border-box" }}>
            <div style={{ fontSize: "13px", fontWeight: "800", color: "#FFFFFF" }}>FREE DELIVERY</div>
            <div style={{ fontSize: "9px", color: "#B0BEC5", marginTop: "2px" }}>Free delivery on your 2nd order</div>
          </div>
          <div style={{ position: "absolute", left: "62px", top: "286px", width: "116px", height: "116px", borderRadius: "50%", background: "radial-gradient(circle, rgba(124,77,255,.3), transparent 70%)" }} />
          <div style={{ position: "absolute", left: "80px", top: "304px", width: "80px", height: "80px", borderRadius: "50%", background: "#1A1A2E", boxShadow: "0 0 0 3px #7C4DFF, 0 0 0 6px rgba(0,230,118,.35)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="36" height="36" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 6h-2.2A3 3 0 0 0 12 3.5 3 3 0 0 0 6.2 6H4a2 2 0 0 0-2 2v3h20V8a2 2 0 0 0-2-2zM3 13v7a1 1 0 0 0 1 1h7v-8zm10 8h7a1 1 0 0 0 1-1v-7h-8z" fill="#B39DFF" />
            </svg>
          </div>
          <span style={{ position: "absolute", left: "140px", top: "300px", width: "26px", height: "26px", borderRadius: "50%", background: "#7C4DFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5v14l11-7z" fill="#FFFFFF" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}
