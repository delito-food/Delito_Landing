/* Delito Vendor app, Earnings summary. Built from vendorapp EarningSummaryScreen.kt
   (period chips, "Earned today" card on MoneyInk, orders, average earning, order counts, recent payments). Static markup in screen pixels (360 x 800).
   The "va" elements are animated by the partner page's CSS: once the order on the Orders screen is done,
   today's total, the counts and the payments list update. */

import { Flip } from "./VendorOrderScreen";

const C = {
  canvas: "#FBF7EF",
  surface: "#FFFDFA",
  hairline: "#EDE5D8",
  band: "#F5EEE0",
  text: "#1F1B16",
  text2: "#6E6559",
  green: "#25671E",
  moneyInk: "#16301A",
};

const PAYMENTS: [string, string, string][] = [
  ["#K7Q2XD", "08 Dec, 01:12 PM", "+₹212"],
  ["#P3M9TA", "08 Dec, 12:47 PM", "+₹168"],
  ["#W2B6NE", "08 Dec, 12:05 PM", "+₹304"],
  ["#H4J8RV", "08 Dec, 11:38 AM", "+₹146"],
];

export default function VendorEarningsScreen() {
  return (
    <div style={{ position: "relative", width: "360px", height: "800px", overflow: "hidden", background: C.canvas, fontFamily: "var(--font-roboto)", color: C.text, boxSizing: "border-box", paddingTop: "38px", fontVariantNumeric: "tabular-nums" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "14px", height: "56px", padding: "0 16px" }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={C.text} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
        <div style={{ flex: 1, fontSize: "21px", fontWeight: 700 }}>Earnings</div>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={C.text} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
        </svg>
      </div>
      <div style={{ display: "flex", gap: "8px", padding: "4px 16px 14px" }}>
        {["Today", "This week", "This month", "All time"].map((p, i) => (
          <span key={p} style={{ height: "32px", padding: "0 11px", borderRadius: "9px", display: "inline-flex", alignItems: "center", fontSize: "12px", fontWeight: i === 0 ? 600 : 400, background: i === 0 ? C.green : C.surface, color: i === 0 ? "#fff" : C.text2, border: `1px solid ${i === 0 ? C.green : C.hairline}`, whiteSpace: "nowrap" }}>
            {p}
          </span>
        ))}
      </div>

      <div style={{ margin: "0 16px", borderRadius: "18px", background: C.moneyInk, padding: "20px 20px 22px", color: "#fff" }}>
        <div style={{ fontSize: "13px", color: "rgba(255,255,255,.6)" }}>Earned today</div>
        <Flip from="₹3,268" to="₹3,480" style={{ fontSize: "34px", fontWeight: 700, letterSpacing: "-.6px", marginTop: "4px" }} />
        <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", marginTop: "10px", fontSize: "12.5px", color: "#A7D98B", fontWeight: 600 }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 15l7-7 7 7" />
          </svg>
          Up 12% on the previous day
        </div>
      </div>

      <div style={{ display: "flex", gap: "10px", margin: "12px 16px 0" }}>
        {[
          ["Orders", "17", "18"],
          ["Average earning", "₹192", "₹193"],
        ].map(([l, a, b]) => (
          <div key={l} style={{ flex: 1, borderRadius: "16px", background: C.surface, border: `1px solid ${C.hairline}`, padding: "14px 16px" }}>
            <div style={{ fontSize: "12px", color: C.text2 }}>{l}</div>
            <Flip from={a} to={b} style={{ fontSize: "22px", fontWeight: 700, marginTop: "4px" }} />
          </div>
        ))}
      </div>

      <div style={{ margin: "12px 16px 0", borderRadius: "16px", background: C.surface, border: `1px solid ${C.hairline}`, padding: "6px 16px" }}>
        {[
          ["Completed", "17", "18", "#26A69A"],
          ["Pending", "0", "0", "#FFA726"],
          ["Cancelled", "0", "0", "#E53935"],
        ].map(([l, a, b, c], i) => (
          <div key={l} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "9px 0", borderTop: i ? `1px solid ${C.hairline}` : "none" }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: c }} />
            <span style={{ flex: 1, fontSize: "13.5px", color: C.text2 }}>{l}</span>
            <Flip from={a} to={b} style={{ fontSize: "14px", fontWeight: 600 }} />
          </div>
        ))}
      </div>

      <div style={{ margin: "18px 16px 8px", fontSize: "15px", fontWeight: 700 }}>Recent payments</div>
      <div style={{ height: "250px", overflow: "hidden" }}>
        <div className="va ve-pays">
          {PAYMENTS.map(([id, t, amt], i) => (
            <div key={id} className={i === 0 ? "va ve-paynew" : undefined} style={{ display: "flex", alignItems: "center", height: "54px", boxSizing: "border-box", margin: "0 16px 8px", borderRadius: "14px", background: C.surface, border: `1px solid ${C.hairline}`, padding: "0 16px" }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: "14px", fontWeight: 600 }}>{id}</div>
                <div style={{ fontSize: "11.5px", color: "#9A9187", marginTop: "2px" }}>{t}</div>
              </div>
              <span style={{ fontSize: "15px", fontWeight: 700, color: C.green, letterSpacing: "-.2px" }}>{amt}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
