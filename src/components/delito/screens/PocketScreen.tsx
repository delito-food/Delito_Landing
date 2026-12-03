/* PocketScreen, ported from the design canvas. Static markup: sizes are in screen pixels (360 x 800). */
import Image from "next/image";

export default function PocketScreen() {
  return (
    <div style={{ position: "relative", width: "360px", height: "800px", overflow: "hidden", background: "#FFFDF8", fontFamily: "var(--font-roboto)", color: "#1F1B16", fontVariantNumeric: "tabular-nums" }}>
      <svg width="360" height="800" viewBox="0 0 360 800" aria-hidden="true" style={{ position: "absolute", left: "0", top: "0" }}>
        <g fill="none" stroke="rgba(255,193,7,.26)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M40 250l18-30 18 30z" />
          <path d="M300 236h22l-3 26h-16z" />
          <circle cx="170" cy="560" r="12" />
          <circle cx="170" cy="560" r="4" />
          <path d="M28 470c10-10 22-6 26 4s14 12 22 4" />
          <path d="M320 520c-12 0-18 10-16 20h32c2-10-4-20-16-20z" />
          <path d="M60 700l40-20M66 696l4 8M78 690l4 8M90 684l4 8" />
          <path d="M286 690c0-8 12-8 12 0s-18 10-18-2 22-12 24 2" />
          <path d="M200 300l14-24 14 24z" />
        </g>
      </svg>
      <div style={{ position: "relative", zIndex: "1" }}>
        <svg width="360" height="184" viewBox="0 0 360 184" preserveAspectRatio="none" aria-hidden="true" style={{ position: "absolute", left: "0", top: "0" }}>
          <path d="M0 0H360V170Q343.6 184 327.3 170Q310.9 184 294.5 170Q278.2 184 261.8 170Q245.5 184 229.1 170Q212.7 184 196.4 170Q180 184 163.6 170Q147.3 184 130.9 170Q114.5 184 98.2 170Q81.8 184 65.5 170Q49.1 184 32.7 170Q16.4 184 0 170Z" fill="#1C1D16" />
        </svg>
        <div style={{ position: "relative", padding: "40px 20px 0", height: "184px", boxSizing: "border-box" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <span style={{ width: "40px", height: "40px", display: "flex", alignItems: "center", justifyContent: "center", marginLeft: "-8px" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 11H7.8l5.6-5.6L12 4l-8 8 8 8 1.4-1.4L7.8 13H20z" fill="#FFFFFF" />
              </svg>
            </span>
            <div style={{ flex: "1", marginLeft: "8px" }}>
              <div style={{ display: "flex", alignItems: "baseline", fontSize: "34px", fontWeight: "800", lineHeight: "1.05" }}>
                <span style={{ color: "#FFC107", letterSpacing: "-2px" }}>Pocket</span>
                <span style={{ color: "#FFFFFF", letterSpacing: "-1px" }}>Eats</span>
              </div>
              <div style={{ fontSize: "14px", color: "rgba(255,255,255,.85)", letterSpacing: "-.2px", marginTop: "2px" }}>Pocket-friendly meals that hit the spot</div>
            </div>
            <span style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgba(255,255,255,.18)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 17v2h6v-2zM3 5v2h10V5zm10 16v-2h8v-2h-8v-2h-2v6zM7 9v2H3v2h4v2h2V9zm14 4v-2H11v2zm-6-4h2V7h4V5h-4V3h-2z" fill="#FFFFFF" />
              </svg>
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginTop: "14px", paddingLeft: "40px" }}>
            <div>
              <div style={{ fontSize: "10.5px", fontWeight: "500", color: "rgba(255,255,255,.6)", letterSpacing: ".4px" }}>showing dishes from</div>
              <div style={{ fontSize: "17px", fontWeight: "700", color: "#FFFFFF", letterSpacing: "-.4px", marginTop: "1px" }}>All restaurants</div>
            </div>
            <span style={{ display: "flex", alignItems: "center", gap: "2px", fontSize: "11.5px", fontWeight: "700", color: "#FFC107", paddingBottom: "2px" }}>
              Only this
              <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 4l-1.4 1.4 5.6 5.6H4v2h12.2l-5.6 5.6L12 20l8-8z" fill="#FFC107" />
              </svg>
            </span>
          </div>
        </div>
      </div>
      <div style={{ position: "relative", zIndex: "1", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px", padding: "14px 16px 0" }}>
        <div style={{ borderRadius: "18px", background: "#FFFFFF", boxShadow: "0 1px 3px rgba(31,27,22,.10), 0 0 0 1px #EDE5D8", overflow: "hidden" }}>
          <div style={{ position: "relative", height: "136px" }}>
            <Image src="/images/makeover/samosa-plate.jpg" alt="Samosa plate" width={168} height={168} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <span style={{ position: "absolute", left: "8px", top: "8px", width: "14px", height: "14px", border: "1.5px solid #0F8A00", borderRadius: "3px", background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box" }}>
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#0F8A00" }} />
            </span>
            <span style={{ position: "absolute", right: "8px", top: "8px", padding: "3px 6px", borderRadius: "6px", background: "#FFC107", color: "#14150F", fontSize: "9px", fontWeight: "800" }}>BESTSELLER</span>
          </div>
          <div style={{ padding: "10px 12px 12px" }}>
            <div style={{ fontSize: "14px", fontWeight: "700" }}>Samosa (2 pcs)</div>
            <div style={{ display: "flex", alignItems: "center", gap: "4px", marginTop: "4px", fontSize: "10px", color: "#6E6559" }}>
              <span style={{ padding: "1px 4px", borderRadius: "4px", background: "#F0F5E9", color: "#25671E" }}>★ 4.5</span>
              320+ ordered
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "4px", marginTop: "4px", fontSize: "11px", color: "#6E6559" }}>
              <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 4H4v2h16zm1 10v-2l-1-5H4l-1 5v2h1v6h10v-6h4v6h2v-6zm-9 4H6v-4h6z" fill="#6E6559" />
              </svg>
              Sharma Sweets
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "5px", marginTop: "8px" }}>
              <span style={{ fontSize: "17px", fontWeight: "800" }}>₹30</span>
              <span style={{ fontSize: "12px", color: "#6E6559", textDecoration: "line-through" }}>₹40</span>
              <span style={{ fontSize: "11px", fontWeight: "700", color: "#48A111" }}>25% OFF</span>
            </div>
            <div style={{ marginTop: "8px", height: "36px", borderRadius: "10px", background: "#FFC107", color: "#14150F", fontSize: "13px", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center" }}>ADD</div>
          </div>
        </div>
        <div style={{ borderRadius: "18px", background: "#FFFFFF", boxShadow: "0 1px 3px rgba(31,27,22,.10), 0 0 0 1px #EDE5D8", overflow: "hidden" }}>
          <div style={{ position: "relative", height: "136px" }}>
            <Image src="/images/makeover/vada-pav.jpg" alt="Vada pav" width={168} height={168} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <span style={{ position: "absolute", left: "8px", top: "8px", width: "14px", height: "14px", border: "1.5px solid #0F8A00", borderRadius: "3px", background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box" }}>
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#0F8A00" }} />
            </span>
          </div>
          <div style={{ padding: "10px 12px 12px" }}>
            <div style={{ fontSize: "14px", fontWeight: "700" }}>Vada Pav</div>
            <div style={{ display: "flex", alignItems: "center", gap: "4px", marginTop: "4px", fontSize: "10px", color: "#6E6559" }}>
              <span style={{ padding: "1px 4px", borderRadius: "4px", background: "#F0F5E9", color: "#25671E" }}>★ 4.3</span>
              180+ ordered
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "4px", marginTop: "4px", fontSize: "11px", color: "#6E6559" }}>
              <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 4H4v2h16zm1 10v-2l-1-5H4l-1 5v2h1v6h10v-6h4v6h2v-6zm-9 4H6v-4h6z" fill="#6E6559" />
              </svg>
              Bombay Snack Corner
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "5px", marginTop: "8px" }}>
              <span style={{ fontSize: "17px", fontWeight: "800" }}>₹45</span>
            </div>
            <div style={{ marginTop: "8px", height: "36px", borderRadius: "10px", background: "#14150F", color: "#FFC107", fontSize: "15px", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 12px" }}>
              <span>−</span>
              <span>1</span>
              <span>+</span>
            </div>
          </div>
        </div>
        <div style={{ borderRadius: "18px", background: "#FFFFFF", boxShadow: "0 1px 3px rgba(31,27,22,.10), 0 0 0 1px #EDE5D8", overflow: "hidden" }}>
          <div style={{ position: "relative", height: "136px" }}>
            <Image src="/images/makeover/veg-momos.jpg" alt="Veg momos" width={168} height={168} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <span style={{ position: "absolute", left: "8px", top: "8px", width: "14px", height: "14px", border: "1.5px solid #0F8A00", borderRadius: "3px", background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box" }}>
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#0F8A00" }} />
            </span>
            <span style={{ position: "absolute", left: "8px", bottom: "8px", padding: "3px 7px", borderRadius: "6px", background: "rgba(26,26,26,.72)", color: "#FFFFFF", fontSize: "10px", fontWeight: "600" }}>Other shop</span>
          </div>
          <div style={{ padding: "10px 12px 12px" }}>
            <div style={{ fontSize: "14px", fontWeight: "700" }}>Veg Momos (6 pcs)</div>
            <div style={{ display: "flex", alignItems: "center", gap: "4px", marginTop: "4px", fontSize: "11px", color: "#6E6559" }}>Tibet Momo Point</div>
          </div>
        </div>
        <div style={{ borderRadius: "18px", background: "#FFFFFF", boxShadow: "0 1px 3px rgba(31,27,22,.10), 0 0 0 1px #EDE5D8", overflow: "hidden" }}>
          <div style={{ position: "relative", height: "136px" }}>
            <Image src="/images/makeover/masala-dosa.jpg" alt="Masala dosa" width={168} height={168} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <span style={{ position: "absolute", left: "8px", top: "8px", width: "14px", height: "14px", border: "1.5px solid #0F8A00", borderRadius: "3px", background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box" }}>
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#0F8A00" }} />
            </span>
          </div>
          <div style={{ padding: "10px 12px 12px" }}>
            <div style={{ fontSize: "14px", fontWeight: "700" }}>Masala Dosa</div>
            <div style={{ display: "flex", alignItems: "center", gap: "4px", marginTop: "4px", fontSize: "11px", color: "#6E6559" }}>Annapurna South Indian</div>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: "16px", right: "16px", bottom: "30px", zIndex: "2", borderRadius: "13px", background: "#F0F5E9", boxShadow: "0 1px 3px rgba(31,27,22,.12)", padding: "9px 12px", display: "flex", alignItems: "center", gap: "10px" }}>
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-2 15l-5-5 1.4-1.4 3.6 3.6 7.6-7.6L19 8z" fill="#25671E" />
        </svg>
        <div style={{ flex: "1" }}>
          <div style={{ fontSize: "12.5px", fontWeight: "700", color: "#25671E" }}>Best delivery rate unlocked</div>
          <div style={{ height: "4px", borderRadius: "2px", background: "#25671E", marginTop: "6px" }} />
        </div>
        <span style={{ padding: "3px 7px", borderRadius: "6px", background: "#25671E", color: "#FFFFFF", fontSize: "9.5px", fontWeight: "800" }}>₹143</span>
      </div>
    </div>
  );
}
