/* TrackScreen, ported from the design canvas. Static markup: sizes are in screen pixels (360 x 800). */
import Image from "next/image";

export default function TrackScreen() {
  return (
    <div style={{ position: "relative", width: "360px", height: "800px", overflow: "hidden", background: "#EDE8DD", fontFamily: "var(--font-roboto)", color: "#16130F", fontVariantNumeric: "tabular-nums" }}>
      <svg width="360" height="440" viewBox="0 0 360 440" role="img" aria-label="Map showing the rider's route from the restaurant to your home" style={{ position: "absolute", left: "0", top: "0" }}>
        <rect width="360" height="440" fill="#EDE8DD" />
        <path d="M-10 300 C60 280 120 300 170 330 S280 380 380 360 L380 400 C280 420 200 380 150 360 S40 330 -10 340 Z" fill="#D3E3E8" />
        <path d="M210 40 h120 v110 h-90 z" fill="#D6E5CB" />
        <path d="M20 170 h80 v70 h-80 z" fill="#D6E5CB" />
        <g fill="#F6F2EA">
          <rect x="18" y="52" width="76" height="92" rx="4" />
          <rect x="118" y="52" width="70" height="92" rx="4" />
          <rect x="118" y="170" width="70" height="70" rx="4" />
          <rect x="212" y="176" width="58" height="64" rx="4" />
          <rect x="292" y="176" width="58" height="64" rx="4" />
          <rect x="18" y="380" width="120" height="70" rx="4" />
          <rect x="212" y="268" width="138" height="40" rx="4" />
        </g>
        <g stroke="#FFFFFF" strokeLinecap="round" fill="none">
          <path d="M-10 156 H380" strokeWidth="14" />
          <path d="M106 -10 V460" strokeWidth="12" />
          <path d="M200 -10 V260 L280 330 V460" strokeWidth="10" />
          <path d="M-10 255 H380" strokeWidth="8" />
          <path d="M282 160 V255" strokeWidth="7" />
          <path d="M-10 60 C40 50 70 40 106 40" strokeWidth="6" />
        </g>
        <text x="128" y="150" fontFamily="Roboto" fontSize="10" fill="#8F8577">Agra Road</text>
        <text x="112" y="118" fontFamily="Roboto" fontSize="10" fill="#8F8577" transform="rotate(-90 112 118)">Sasni Gate Rd</text>
        <text x="226" y="252" fontFamily="Roboto" fontSize="10" fill="#8F8577">Bus Stand Rd</text>
        <path d="M60 84 L106 84 L106 156 L200 156 L200 255 L282 255" fill="none" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M60 84 L106 84 L106 156 L200 156 L200 205" fill="none" stroke="#25671E" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M200 205 L200 255 L282 255" fill="none" stroke="#25671E" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 9" />
        <circle cx="60" cy="84" r="9" fill="#16130F" />
        <path d="M57 79v5a2 2 0 0 0 2 2v4M63 79v11" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <div style={{ position: "absolute", left: "266px", top: "220px", width: "32px", height: "40px" }}>
        <svg width="32" height="40" viewBox="0 0 32 40" aria-hidden="true">
          <path d="M16 39s14-12.5 14-23A14 14 0 0 0 2 16c0 10.5 14 23 14 23z" fill="#25671E" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M10 17l6-5 6 5v6h-4v-4h-4v4h-4z" fill="#FFFFFF" />
        </svg>
      </div>
      <div style={{ position: "absolute", left: "177px", top: "182px", width: "46px", height: "46px", borderRadius: "50%", background: "#FFFFFF", boxShadow: "0 0 0 3px #25671E, 0 8px 16px -4px rgba(0,0,0,.35)", overflow: "hidden" }}>
        <Image src="/images/makeover/delito-rider-mascot.webp" alt="" width={102} height={158} style={{ position: "absolute", left: "-41px", top: "-2px", width: "102px", height: "158px" }} />
      </div>
      <div style={{ position: "absolute", left: "16px", right: "16px", top: "42px", display: "flex", justifyContent: "space-between" }}>
        <span style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#FFFDFA", boxShadow: "0 2px 8px rgba(0,0,0,.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16130F" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </span>
        <span style={{ height: "40px", padding: "0 16px", borderRadius: "20px", background: "#FFFDFA", boxShadow: "0 2px 8px rgba(0,0,0,.12)", display: "flex", alignItems: "center", fontSize: "14px", fontWeight: "600" }}>Help</span>
      </div>
      <div style={{ position: "absolute", left: "0", right: "0", top: "398px", bottom: "0", background: "#FFFDFA", borderRadius: "24px 24px 0 0", boxShadow: "0 -8px 24px -8px rgba(0,0,0,.18)", padding: "10px 16px 0" }}>
        <div style={{ width: "36px", height: "4px", borderRadius: "2px", background: "#E4DDD1", margin: "0 auto" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: "14px" }}>
          <div>
            <div style={{ fontSize: "24px", fontWeight: "900", letterSpacing: "-.3px" }}>Arriving in 8 min</div>
            <div style={{ fontSize: "13px", color: "#5F574C", marginTop: "3px" }}>Ravi picked up your order at 8:12</div>
          </div>
          <span style={{ height: "26px", padding: "0 10px", borderRadius: "13px", background: "#E6F0E2", color: "#1F5C1A", fontSize: "12.5px", fontWeight: "700", display: "flex", alignItems: "center" }}>8:22 PM</span>
        </div>
        <div style={{ display: "flex", gap: "4px", marginTop: "16px" }}>
          <span style={{ flex: "1", height: "5px", borderRadius: "3px", background: "#25671E" }} />
          <span style={{ flex: "1", height: "5px", borderRadius: "3px", background: "#25671E" }} />
          <span style={{ flex: "1", height: "5px", borderRadius: "3px", background: "#25671E" }} />
          <span style={{ flex: "1", height: "5px", borderRadius: "3px", background: "linear-gradient(90deg, #25671E 55%, #ECE7DF 55%)" }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "7px", fontSize: "11px", color: "#5F574C" }}>
          <span>Placed</span>
          <span>Cooking</span>
          <span>Picked up</span>
          <span style={{ color: "#16130F", fontWeight: "700" }}>On the way</span>
        </div>
        <div style={{ marginTop: "14px", border: "1px solid #ECE7DF", borderRadius: "16px", padding: "12px", display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{ position: "relative", width: "44px", height: "44px", borderRadius: "50%", background: "#E6F0E2", overflow: "hidden", flex: "none" }}>
            <Image src="/images/makeover/delito-rider-mascot.webp" alt="" width={98} height={152} style={{ position: "absolute", left: "-39px", top: "-2px", width: "98px", height: "152px" }} />
          </div>
          <div style={{ flex: "1" }}>
            <div style={{ fontSize: "15px", fontWeight: "700" }}>Ravi</div>
            <div style={{ fontSize: "12px", color: "#5F574C", marginTop: "2px" }}>Your Delito rider</div>
          </div>
          <span style={{ width: "44px", height: "44px", borderRadius: "50%", background: "#25671E", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
            </svg>
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "12px" }}>
          <div>
            <div style={{ fontSize: "13.5px", fontWeight: "600" }}>Delivery OTP</div>
            <div style={{ fontSize: "12px", color: "#5F574C", marginTop: "2px" }}>Share it when the food arrives</div>
          </div>
          <div style={{ display: "flex", gap: "5px", fontSize: "17px", fontWeight: "800" }}>
            <span style={{ width: "28px", height: "34px", borderRadius: "8px", background: "#F3EEE5", display: "flex", alignItems: "center", justifyContent: "center" }}>4</span>
            <span style={{ width: "28px", height: "34px", borderRadius: "8px", background: "#F3EEE5", display: "flex", alignItems: "center", justifyContent: "center" }}>8</span>
            <span style={{ width: "28px", height: "34px", borderRadius: "8px", background: "#F3EEE5", display: "flex", alignItems: "center", justifyContent: "center" }}>2</span>
            <span style={{ width: "28px", height: "34px", borderRadius: "8px", background: "#F3EEE5", display: "flex", alignItems: "center", justifyContent: "center" }}>1</span>
          </div>
        </div>
        <div style={{ marginTop: "14px", borderRadius: "14px", background: "#EEF4EC", padding: "12px", display: "flex", alignItems: "center", gap: "12px" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1F5C1A" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
            <rect x="3" y="14" width="4" height="6" rx="1.5" />
            <rect x="17" y="14" width="4" height="6" rx="1.5" />
          </svg>
          <div style={{ flex: "1" }}>
            <div style={{ fontSize: "13.5px", fontWeight: "600" }}>Problem with this order?</div>
            <div style={{ fontSize: "12px", color: "#5F574C", marginTop: "2px" }}>Call a person from our team</div>
          </div>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1F5C1A" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </div>
      </div>
    </div>
  );
}
