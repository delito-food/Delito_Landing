"use client";

interface ReferralTrackerProps {
  referralCode: string;
  extraSpinsEarned: number;
  totalReferrals: number;
}

export default function ReferralTracker({ referralCode, extraSpinsEarned, totalReferrals }: ReferralTrackerProps) {
  const shareText = `Hey! Join Delito and we both get a FREE spin on the reward wheel! Click here: https://www.delitofoods.com/invite?ref=${referralCode}`;

  const handleShare = () => {
    const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="panel" style={{ width: "100%" }}>
      <h2 style={{ margin: 0, fontWeight: 800, fontStretch: "108%", fontSize: "26px", lineHeight: 1.15, letterSpacing: "-.01em" }}>
        Refer friends, get spins
      </h2>
      <p style={{ margin: "10px 0 0", fontSize: "16px", lineHeight: 1.55, color: "#4E5F50" }}>
        When your friend joins Delito and spins the wheel, you get an extra spin right away.
      </p>

      <dl style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", margin: "22px 0 0" }}>
        <div style={{ display: "flex", flexDirection: "column-reverse", background: "#fff", border: "1px solid #DCE9D5", borderRadius: "12px", padding: "14px 16px" }}>
          <dt style={{ marginTop: "6px", fontSize: "14px", color: "#4E5F50" }}>Friends joined</dt>
          <dd style={{ margin: 0, fontWeight: 800, fontStretch: "108%", fontSize: "34px", lineHeight: 1, color: "#0E3F18" }}>{totalReferrals}</dd>
        </div>
        <div style={{ display: "flex", flexDirection: "column-reverse", background: "#fff", border: "1px solid #DCE9D5", borderRadius: "12px", padding: "14px 16px" }}>
          <dt style={{ marginTop: "6px", fontSize: "14px", color: "#4E5F50" }}>Extra spins</dt>
          <dd style={{ margin: 0, fontWeight: 800, fontStretch: "108%", fontSize: "34px", lineHeight: 1, color: "#187427" }}>{extraSpinsEarned}</dd>
        </div>
      </dl>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", marginTop: "12px", background: "#fff", border: "1.5px dashed #9DBF95", borderRadius: "12px", padding: "12px 16px" }}>
        <span style={{ fontSize: "14px", color: "#4E5F50" }}>Your code</span>
        <span style={{ fontWeight: 800, fontSize: "20px", letterSpacing: ".08em" }}>{referralCode}</span>
      </div>

      <button
        type="button"
        onClick={handleShare}
        className="btn"
        style={{ width: "100%", marginTop: "16px", height: "54px", background: "#25D366", color: "#fff" }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 20l1.4-4A8 8 0 1 1 8.5 19z" />
        </svg>
        Share on WhatsApp
      </button>
    </div>
  );
}
