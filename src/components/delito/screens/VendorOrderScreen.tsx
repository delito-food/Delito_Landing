/* Delito Vendor app: an order ringing, being accepted, marked ready and delivered.
   Built from vendorapp CategorizedOrdersList.kt, SwipeToAcceptButton.kt, PreparationTimeDialog.kt,
   Navigation.kt (bottom bar), VendorDesign.kt and AppColors.kt (labels, status colours, layout).
   Static markup in screen pixels (360 x 800).
   Every element with the "va" class is animated by the partner page's CSS (globals.css, "vendor app demo");
   without that CSS, or with reduced motion, the screen shows the new order waiting to be accepted. */

import type { CSSProperties } from "react";

const C = {
  canvas: "#FBF7EF",
  surface: "#FFFDFA",
  hairline: "#EDE5D8",
  band: "#F5EEE0",
  text: "#1F1B16",
  text2: "#6E6559",
  text3: "#9A9187",
  green: "#25671E",
  success: "#4CAF50",
  pending: "#FFA726",
  preparing: "#42A5F5",
  prepared: "#26A69A",
  greenWash: "#F0F5E9",
};

const stack: CSSProperties = { display: "grid" };
const cell: CSSProperties = { gridArea: "1 / 1" };

function Chip({ label, color, className }: { label: string; color: string; className: string }) {
  return (
    <span className={className} style={{ ...cell, justifySelf: "end", height: "24px", padding: "0 10px", borderRadius: "8px", background: `${color}1F`, color, fontSize: "11.5px", fontWeight: 700, display: "inline-flex", alignItems: "center" }}>
      {label}
    </span>
  );
}

function Slider({ label, n }: { label: string; n: 1 | 2 }) {
  return (
    <div style={{ position: "relative", height: "50px", borderRadius: "25px", background: "#E8F5E9", display: "flex", alignItems: "center", justifyContent: "center", color: "#2E7D32", fontSize: "14px", fontWeight: 600, overflow: "hidden" }}>
      <span className={`va vo-fill vo-fill${n}`} style={{ position: "absolute", inset: 0, borderRadius: "25px", background: "rgba(76,175,80,.32)" }} />
      <span className={`va vo-label${n}`} style={{ position: "relative" }}>
        {label}
      </span>
      <span className={`va vo-knob${n}`} style={{ position: "absolute", left: "4px", top: "4px", width: "42px", height: "42px", borderRadius: "50%", background: C.success, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 6px rgba(0,0,0,.18)" }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 6l6 6-6 6" />
        </svg>
      </span>
    </div>
  );
}

function Item({ qty, name, note }: { qty: number; name: string; note: string }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: "10px", padding: "6px 0" }}>
      <span className="va vo-qty" style={{ fontSize: "21px", fontWeight: 700, color: C.pending, minWidth: "30px" }}>
        {qty}×
      </span>
      <div>
        <div style={{ fontSize: "19px", fontWeight: 600, lineHeight: 1.2 }}>{name}</div>
        <div style={{ fontSize: "13px", color: C.green, fontWeight: 600, marginTop: "3px" }}>{note}</div>
      </div>
    </div>
  );
}

/** A number that changes once the order is delivered: old and new value stacked, the CSS swaps them. */
export function Flip({ from, to, style }: { from: string; to: string; style?: CSSProperties }) {
  return (
    <span style={{ ...stack, ...style }}>
      <span className="va v-old" style={cell}>
        {from}
      </span>
      <span className="va v-new" style={cell}>
        {to}
      </span>
    </span>
  );
}

export default function VendorOrderScreen() {
  return (
    <div style={{ position: "relative", width: "360px", height: "800px", overflow: "hidden", background: C.canvas, fontFamily: "var(--font-roboto)", color: C.text, boxSizing: "border-box", paddingTop: "38px", fontVariantNumeric: "tabular-nums" }}>
      {/* top bar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "60px", padding: "0 18px" }}>
        <div>
          <div style={{ fontSize: "12.5px", color: C.text2 }}>Welcome</div>
          <div style={{ fontSize: "21px", fontWeight: 700, marginTop: "1px" }}>Good Afternoon</div>
        </div>
        <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", height: "30px", padding: "0 12px", borderRadius: "15px", background: "#E6F0E2", color: C.green, fontSize: "13px", fontWeight: 600 }}>
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#48A111" }} />
          Online
        </span>
      </div>

      {/* today */}
      <div style={{ display: "flex", gap: "10px", margin: "6px 14px 0" }}>
        {[
          ["Today's Orders", "17", "18"],
          ["Today's Earnings", "₹3,268", "₹3,480"],
        ].map(([l, a, b]) => (
          <div key={l} style={{ flex: 1, borderRadius: "14px", background: C.surface, border: `1px solid ${C.hairline}`, padding: "10px 14px" }}>
            <div style={{ fontSize: "11.5px", color: C.text2 }}>{l}</div>
            <Flip from={a} to={b} style={{ fontSize: "19px", fontWeight: 700, marginTop: "2px" }} />
          </div>
        ))}
      </div>

      {/* section heading */}
      <div style={{ ...stack, margin: "18px 18px 10px", height: "20px" }}>
        {[
          ["vo-seca", "New orders", C.pending],
          ["vo-b", "Preparing", C.preparing],
          ["vo-secc", "Ready for pickup", C.prepared],
          ["vo-secd", "Completed", C.prepared],
        ].map(([k, t, c]) => (
          <div key={k} className={`va ${k}`} style={{ ...cell, display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", fontWeight: 700 }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: c }} />
            {t}
            <span style={{ fontSize: "12px", color: C.text2, fontWeight: 500 }}>1</span>
          </div>
        ))}
      </div>

      {/* the order */}
      <div className="va vo-card" style={{ margin: "0 14px", borderRadius: "18px", background: C.surface, border: `1px solid ${C.hairline}`, padding: "16px 16px 14px", boxShadow: "0 10px 24px -18px rgba(31,27,22,.4)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: "16px", fontWeight: 700 }}>#K7Q2XD</div>
            <div style={{ fontSize: "12.5px", color: C.text2, marginTop: "2px" }}>Just now · Paid online</div>
          </div>
          <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <svg className="va vo-bell" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.pending} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9" />
              <path d="M10 20a2 2 0 0 0 4 0" />
            </svg>
            <span style={stack}>
              <Chip label="Pending" color={C.pending} className="va vo-a" />
              <Chip label="Preparing" color={C.preparing} className="va vo-b" />
              <Chip label="Prepared" color={C.prepared} className="va vo-c" />
              <Chip label="Delivered" color={C.prepared} className="va vo-d" />
            </span>
          </span>
        </div>
        <div style={{ height: "1px", background: C.hairline, margin: "12px 0 6px" }} />
        <Item qty={2} name="Veg Steamed Momos" note="Full plate · Extra chutney" />
        <Item qty={1} name="Paneer Fried Momos" note="Half plate" />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "10px", padding: "11px 12px", borderRadius: "10px", background: C.band }}>
          <span style={{ fontSize: "12.5px", color: C.text2 }}>You earn</span>
          <span style={{ fontSize: "17px", fontWeight: 700, color: C.green, letterSpacing: "-.3px" }}>₹212</span>
        </div>

        {/* what the shop does next, one layer per status */}
        <div style={{ position: "relative", height: "124px", marginTop: "14px" }}>
          <div className="va vo-a" style={{ position: "absolute", inset: 0 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontSize: "12px", color: C.text2 }}>Accept within</span>
              <span style={{ fontSize: "14px", fontWeight: 700, color: C.pending }}>9:42</span>
            </div>
            <div style={{ height: "3px", borderRadius: "2px", background: C.band, margin: "6px 0 12px" }}>
              <div style={{ width: "97%", height: "3px", borderRadius: "2px", background: C.pending }} />
            </div>
            <Slider label="Slide to accept" n={1} />
            <div style={{ textAlign: "center", fontSize: "13px", fontWeight: 600, color: C.text3, paddingTop: "10px" }}>Decline</div>
          </div>
          <div className="va vo-b" style={{ position: "absolute", inset: 0 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontSize: "12px", color: C.text2 }}>Ready in</span>
              <span style={{ fontSize: "14px", fontWeight: 700, color: C.preparing }}>15 min</span>
            </div>
            <div style={{ height: "3px", borderRadius: "2px", background: C.band, margin: "6px 0 12px" }}>
              <div style={{ width: "30%", height: "3px", borderRadius: "2px", background: C.preparing }} />
            </div>
            <Slider label="Slide to mark ready" n={2} />
          </div>
          <div className="va vo-c" style={{ position: "absolute", inset: 0 }}>
            <div style={{ borderRadius: "12px", background: C.band, padding: "14px 16px" }}>
              <div style={{ fontSize: "12px", color: C.text2 }}>Pickup PIN</div>
              <div style={{ fontSize: "26px", fontWeight: 700, letterSpacing: "8px", marginTop: "4px" }}>4827</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "12px", fontSize: "13px", color: C.text2 }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.text2} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="6" cy="17" r="3" />
                <circle cx="18" cy="17" r="3" />
                <path d="M9 17h6l-3-7H8M15 6h3l2 6" />
              </svg>
              Delivery partner
            </div>
          </div>
          <div className="va vo-d" style={{ position: "absolute", inset: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", borderRadius: "12px", background: "rgba(38,166,154,.1)", padding: "16px" }}>
              <span style={{ width: "36px", height: "36px", borderRadius: "50%", background: C.prepared, display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </span>
              <div>
                <div style={{ fontSize: "16px", fontWeight: 700 }}>Delivered</div>
                <div style={{ fontSize: "12px", color: C.text2, marginTop: "2px" }}>08 Dec, 01:12 PM</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* bottom bar (Navigation.kt) */}
      <div style={{ position: "absolute", left: "16px", right: "16px", bottom: "24px", height: "64px", borderRadius: "24px", background: C.surface, border: `1px solid ${C.hairline}`, display: "flex", alignItems: "center", justifyContent: "space-evenly", padding: "0 8px" }}>
        {[
          ["Welcome", "M4 11l8-6.5 8 6.5V20h-5.5v-5.5h-5V20H4z", true],
          ["Orders", "M12 7v5l3 2M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4 4v4h4", false],
          ["Profile", "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20.5c1-3.8 4-5.5 7.5-5.5s6.5 1.7 7.5 5.5", false],
        ].map(([label, d, on]) => (
          <span key={label as string} style={{ width: "72px", height: "52px", borderRadius: "16px", background: on ? C.greenWash : "transparent", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", color: on ? C.green : C.text3, fontSize: "11px", fontWeight: on ? 700 : 500 }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth={on ? 0 : 1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={d as string} />
            </svg>
            {label}
          </span>
        ))}
      </div>

      {/* Accept Order dialog (PreparationTimeDialog) */}
      <div className="va vo-scrim" style={{ position: "absolute", inset: 0, background: "rgba(20,16,12,.42)" }} />
      <div className="va vo-dialog" style={{ position: "absolute", left: "20px", right: "20px", top: "150px", borderRadius: "26px", background: "#fff", padding: "22px 20px 18px", textAlign: "center" }}>
        <div style={{ fontSize: "22px", fontWeight: 700, color: "#000" }}>Accept Order</div>
        <div style={{ fontSize: "14px", color: C.text2, marginTop: "4px" }}>Order #K7Q2XD</div>
        <div style={{ fontSize: "16px", fontWeight: 600, color: "#000", marginTop: "18px" }}>How long will it take to prepare?</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "8px", marginTop: "14px" }}>
          {["5m", "10m", "15m", "20m", "25m", "30m", "45m", "1h"].map((t) => (
            <span key={t} style={{ height: "42px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", fontWeight: 600, background: t === "15m" ? C.green : C.band, color: t === "15m" ? "#fff" : C.text2 }}>
              {t}
            </span>
          ))}
        </div>
        <div style={{ marginTop: "14px", borderRadius: "12px", background: "rgba(76,175,80,.1)", padding: "12px", fontSize: "16px", fontWeight: 700, color: C.success }}>Ready in 15 minutes</div>
        <div style={{ fontSize: "11px", color: C.text2, marginTop: "8px" }}>Delivery partner will be assigned 2 mins before food is ready</div>
        <div style={{ display: "flex", gap: "10px", marginTop: "16px" }}>
          <span style={{ flex: 1, height: "44px", borderRadius: "22px", border: `1px solid ${C.hairline}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px", fontWeight: 600, color: C.text2 }}>Cancel</span>
          <span className="va vo-press" style={{ position: "relative", overflow: "hidden", flex: 1, height: "44px", borderRadius: "22px", background: C.success, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px", fontWeight: 700, color: "#fff" }}>
            Accept
            <span className="va vo-tap" style={{ position: "absolute", left: "50%", top: "50%", width: "60px", height: "60px", margin: "-30px 0 0 -30px", borderRadius: "50%", background: "rgba(255,255,255,.55)" }} />
          </span>
        </div>
      </div>
    </div>
  );
}
