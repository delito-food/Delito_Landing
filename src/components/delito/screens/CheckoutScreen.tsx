/* CheckoutScreen, ported from the design canvas. Static markup: sizes are in screen pixels (360 x 800). */

export default function CheckoutScreen() {
  return (
    <div style={{ position: "relative", width: "360px", height: "800px", overflow: "hidden", background: "#FBF7EF", fontFamily: "var(--font-roboto)", color: "#16130F", boxSizing: "border-box", paddingTop: "38px", fontVariantNumeric: "tabular-nums" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px", height: "52px", padding: "0 16px" }}>
        <span style={{ width: "36px", height: "36px", borderRadius: "50%", background: "#FFFDFA", border: "1px solid #ECE7DF", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16130F" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </span>
        <div>
          <div style={{ fontSize: "17px", fontWeight: "700" }}>Shree Ram Dhaba</div>
          <div style={{ fontSize: "12.5px", color: "#5F574C", marginTop: "1px" }}>25–30 min to Home</div>
        </div>
      </div>
      <div style={{ margin: "8px 16px 0", height: "36px", borderRadius: "10px", background: "#E6F0E2", display: "flex", alignItems: "center", gap: "8px", padding: "0 12px", fontSize: "12.5px", fontWeight: "600", color: "#1F5C1A" }}>
        <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true">
          <path d="M7.2 0L1 8h4l-1.2 6L11 5.6H7z" fill="#1F5C1A" />
        </svg>
        {" "}
        No delivery fee and no platform fee on Delito
      </div>
      <div style={{ margin: "12px 16px 0", borderRadius: "16px", background: "#FFFDFA", border: "1px solid #ECE7DF", padding: "14px" }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
          <span style={{ marginTop: "3px", width: "13px", height: "13px", border: "1.5px solid #0F8A00", borderRadius: "3px", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#0F8A00" }} />
          </span>
          <div style={{ flex: "1" }}>
            <div style={{ fontSize: "15px", fontWeight: "600" }}>Paneer Butter Masala</div>
            <div style={{ fontSize: "12px", color: "#5F574C", marginTop: "2px" }}>Full · Medium spicy</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", height: "30px", border: "1px solid #25671E", borderRadius: "8px", color: "#25671E", fontWeight: "700", fontSize: "14px" }}>
            <span style={{ width: "24px", textAlign: "center" }}>−</span>
            <span style={{ width: "18px", textAlign: "center" }}>1</span>
            <span style={{ width: "24px", textAlign: "center" }}>+</span>
          </div>
          <div style={{ width: "46px", textAlign: "right", fontSize: "14.5px", fontWeight: "600", marginTop: "5px" }}>₹182</div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", gap: "10px", marginTop: "16px" }}>
          <span style={{ marginTop: "3px", width: "13px", height: "13px", border: "1.5px solid #0F8A00", borderRadius: "3px", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#0F8A00" }} />
          </span>
          <div style={{ flex: "1" }}>
            <div style={{ fontSize: "15px", fontWeight: "600" }}>Butter Naan</div>
            <div style={{ fontSize: "12px", color: "#5F574C", marginTop: "2px" }}>₹30 each</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", height: "30px", border: "1px solid #25671E", borderRadius: "8px", color: "#25671E", fontWeight: "700", fontSize: "14px" }}>
            <span style={{ width: "24px", textAlign: "center" }}>−</span>
            <span style={{ width: "18px", textAlign: "center" }}>2</span>
            <span style={{ width: "24px", textAlign: "center" }}>+</span>
          </div>
          <div style={{ width: "46px", textAlign: "right", fontSize: "14.5px", fontWeight: "600", marginTop: "5px" }}>₹60</div>
        </div>
        <div style={{ borderTop: "1px dashed #E4DDD1", marginTop: "14px", paddingTop: "12px", fontSize: "13px", fontWeight: "600", color: "#25671E" }}>+ Add cooking instructions</div>
      </div>
      <div style={{ margin: "10px 16px 0", borderRadius: "16px", background: "#FFFDFA", border: "1px solid #ECE7DF", padding: "12px 14px", display: "flex", alignItems: "center", gap: "12px" }}>
        <span style={{ width: "30px", height: "30px", borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #FFE27A 0, #F2B50B 45%, #B97F00 100%)", boxShadow: "inset 0 0 0 3px rgba(255,255,255,.35)", flex: "none" }} />
        <div style={{ flex: "1" }}>
          <div style={{ fontSize: "14px", fontWeight: "600" }}>Use 24 Delito Coins</div>
          <div style={{ fontSize: "12px", color: "#5F574C", marginTop: "2px" }}>You have 240 coins</div>
        </div>
        <span style={{ width: "40px", height: "24px", borderRadius: "12px", background: "#25671E", position: "relative" }}>
          <span style={{ position: "absolute", right: "3px", top: "3px", width: "18px", height: "18px", borderRadius: "50%", background: "#FFFFFF" }} />
        </span>
      </div>
      <div style={{ margin: "10px 16px 0", borderRadius: "16px", background: "#FFFDFA", border: "1px solid #ECE7DF", padding: "14px", fontSize: "13.5px" }}>
        <div style={{ fontSize: "15px", fontWeight: "700", marginBottom: "10px" }}>Bill details</div>
        <div style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", color: "#5F574C" }}>
          <span>Item total</span>
          <span style={{ color: "#16130F" }}>₹242</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", color: "#5F574C" }}>
          <span>Delivery fee</span>
          <span style={{ color: "#1F5C1A", fontWeight: "700" }}>FREE</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", color: "#5F574C" }}>
          <span>Platform fee</span>
          <span style={{ color: "#1F5C1A", fontWeight: "700" }}>₹0</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", color: "#5F574C" }}>
          <span>Taxes and restaurant charges</span>
          <span style={{ color: "#16130F" }}>₹12</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", color: "#5F574C" }}>
          <span>Delito Coins</span>
          <span style={{ color: "#1F5C1A", fontWeight: "600" }}>−₹24</span>
        </div>
        <div style={{ borderTop: "1px solid #ECE7DF", marginTop: "8px", paddingTop: "10px", display: "flex", justifyContent: "space-between", fontSize: "16px", fontWeight: "800" }}>
          <span>To pay</span>
          <span>₹230</span>
        </div>
      </div>
      <div style={{ margin: "10px 16px 0", display: "flex", alignItems: "center", gap: "6px", fontSize: "12.5px", color: "#8A6100", fontWeight: "600" }}>
        <span style={{ width: "14px", height: "14px", borderRadius: "50%", background: "#F2B50B" }} />
        You’ll earn 23 coins on this order
      </div>
      <div style={{ position: "absolute", left: "0", right: "0", bottom: "0", height: "96px", background: "#FFFDFA", borderTop: "1px solid #ECE7DF", display: "flex", alignItems: "flex-start", gap: "12px", padding: "12px 16px 0", boxSizing: "border-box" }}>
        <div style={{ flex: "none", paddingTop: "4px" }}>
          <div style={{ fontSize: "10.5px", fontWeight: "700", color: "#5F574C", letterSpacing: ".4px" }}>PAY USING</div>
          <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "14px", fontWeight: "700", marginTop: "3px" }}>
            Cash on delivery
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#16130F" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
        </div>
        <div style={{ flex: "1", height: "52px", borderRadius: "12px", background: "#25671E", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px", fontSize: "15px", fontWeight: "700" }}>
          <span>₹230</span>
          <span>Place order</span>
        </div>
      </div>
    </div>
  );
}
