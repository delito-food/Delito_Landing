/* Delito Vendor app, Orders tab with a new order waiting. Built from vendorapp CategorizedOrdersList.kt
   and SwipeToAcceptButton.kt (labels, colours and layout). Static markup in screen pixels (360 x 800). */

const C = {
  canvas: "#FBF7EF",
  surface: "#FFFDFA",
  hairline: "#EDE5D8",
  band: "#F5EEE0",
  text: "#1F1B16",
  text2: "#6E6559",
  text3: "#9A9187",
  green: "#25671E",
  gold: "#F2B50B",
  goldWash: "#FDF6E3",
};

function Item({ qty, name, note }: { qty: number; name: string; note?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: "10px", padding: "7px 0" }}>
      <span style={{ fontSize: "21px", fontWeight: 700, color: "#C88A00", minWidth: "30px" }}>{qty}×</span>
      <div>
        <div style={{ fontSize: "19px", fontWeight: 600, color: C.text, lineHeight: 1.2 }}>{name}</div>
        {note && <div style={{ fontSize: "13px", color: C.green, fontWeight: 600, marginTop: "3px" }}>{note}</div>}
      </div>
    </div>
  );
}

export default function VendorOrderScreen() {
  return (
    <div style={{ position: "relative", width: "360px", height: "800px", overflow: "hidden", background: C.canvas, fontFamily: "var(--font-roboto)", color: C.text, boxSizing: "border-box", paddingTop: "38px", fontVariantNumeric: "tabular-nums" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "56px", padding: "0 18px" }}>
        <div style={{ fontSize: "22px", fontWeight: 700 }}>Orders</div>
        <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", height: "30px", padding: "0 12px", borderRadius: "15px", background: "#E6F0E2", color: C.green, fontSize: "13px", fontWeight: 600 }}>
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#48A111" }} />
          Online
        </span>
      </div>
      <div style={{ display: "flex", gap: "8px", padding: "4px 18px 12px" }}>
        {[
          ["New", "1", true],
          ["Preparing", "2", false],
          ["Ready", "1", false],
        ].map(([label, n, on]) => (
          <span key={label as string} style={{ display: "inline-flex", alignItems: "center", gap: "6px", height: "32px", padding: "0 12px", borderRadius: "9px", border: `1px solid ${on ? C.green : C.hairline}`, background: on ? C.green : C.surface, color: on ? "#fff" : C.text2, fontSize: "13px", fontWeight: on ? 600 : 500 }}>
            {label}
            <span style={{ fontSize: "12px", opacity: 0.8 }}>{n}</span>
          </span>
        ))}
      </div>

      <div style={{ margin: "0 14px", borderRadius: "18px", background: C.surface, border: `1px solid ${C.hairline}`, padding: "16px 16px 10px", boxShadow: "0 10px 24px -18px rgba(31,27,22,.4)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: "16px", fontWeight: 700 }}>#K7Q2XD</div>
            <div style={{ fontSize: "12.5px", color: C.text2, marginTop: "2px" }}>Just now · Paid online</div>
          </div>
          <span style={{ height: "26px", padding: "0 10px", borderRadius: "13px", background: C.goldWash, color: "#8A6A00", fontSize: "12px", fontWeight: 700, display: "inline-flex", alignItems: "center" }}>New order</span>
        </div>
        <div style={{ height: "1px", background: C.hairline, margin: "12px 0 6px" }} />
        <Item qty={2} name="Veg Steamed Momos" note="Full plate · Extra chutney" />
        <Item qty={1} name="Paneer Fried Momos" note="Half plate" />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "10px", padding: "11px 12px", borderRadius: "10px", background: C.band }}>
          <span style={{ fontSize: "12.5px", color: C.text2 }}>You earn</span>
          <span style={{ fontSize: "17px", fontWeight: 700, color: C.green, letterSpacing: "-.3px" }}>₹212</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "14px" }}>
          <span style={{ fontSize: "12px", color: C.text2 }}>Accept within</span>
          <span style={{ fontSize: "14px", fontWeight: 700, color: C.green }}>9:42</span>
        </div>
        <div style={{ height: "3px", borderRadius: "2px", background: C.band, marginTop: "6px" }}>
          <div style={{ width: "97%", height: "3px", borderRadius: "2px", background: C.green }} />
        </div>
        <div style={{ position: "relative", height: "50px", borderRadius: "25px", background: "#E8F5E9", marginTop: "12px", display: "flex", alignItems: "center", justifyContent: "center", color: "#2E7D32", fontSize: "14px", fontWeight: 600 }}>
          Slide to accept
          <span style={{ position: "absolute", left: "4px", top: "4px", width: "42px", height: "42px", borderRadius: "50%", background: "#4CAF50", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </span>
        </div>
        <div style={{ textAlign: "center", fontSize: "13px", fontWeight: 600, color: C.text3, padding: "12px 0 4px" }}>Decline</div>
      </div>

      <div style={{ margin: "12px 14px 0", borderRadius: "18px", background: C.surface, border: `1px solid ${C.hairline}`, padding: "14px 16px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: "15px", fontWeight: 700 }}>#R5H8LC</div>
          <span style={{ height: "24px", padding: "0 10px", borderRadius: "12px", background: "#E6F0E2", color: C.green, fontSize: "11.5px", fontWeight: 700, display: "inline-flex", alignItems: "center" }}>Preparing</span>
        </div>
        <div style={{ fontSize: "14px", color: C.text2, marginTop: "6px" }}>3× Kurkure Momos · Ready in 15 min</div>
      </div>
    </div>
  );
}
