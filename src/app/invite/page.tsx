"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { PLAY_STORE_URL } from "@/lib/site";

function ReferralCode() {
  const refCode = useSearchParams().get("ref");
  if (!refCode) return null;
  return (
    <div className="panel" style={{ marginTop: "28px", padding: "20px 24px", textAlign: "left" }}>
      <p style={{ margin: 0, fontSize: "14px", fontWeight: 600, color: "#4E5F50" }}>Referral code applied</p>
      <p style={{ margin: "4px 0 0", fontWeight: 800, fontStretch: "108%", fontSize: "30px", letterSpacing: ".06em", color: "#187427", overflowWrap: "anywhere" }}>
        {refCode}
      </p>
    </div>
  );
}

export default function InvitePage() {
  return (
    <main className="flex-1" style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "28px 20px 64px" }}>
      <Link href="/" aria-label="Delito home">
        <Image src="/images/makeover/delito-icon.png" alt="Delito" width={44} height={46} preload />
      </Link>

      <div style={{ width: "100%", maxWidth: "460px", marginTop: "40px", textAlign: "center" }}>
        <div style={{ position: "relative", width: "170px", height: "264px", margin: "0 auto" }}>
          <Image src="/images/makeover/delito-rider-mascot.webp" alt="" width={170} height={264} className="cut" preload />
          <p className="note" style={{ position: "absolute", left: "150px", top: "36px", margin: 0, fontSize: "22px", lineHeight: 1.15, transform: "rotate(6deg)", whiteSpace: "nowrap", textAlign: "left" }}>
            Ek free spin
            <br />
            aapke liye!
          </p>
        </div>

        <h1 className="h1" style={{ fontSize: "44px", marginTop: "24px" }}>
          Your friend invited you to Delito
        </h1>
        <p className="lead" style={{ marginTop: "16px", fontSize: "18px" }}>
          Join now and get a free spin to win coins and free meals.
        </p>

        <Suspense fallback={null}>
          <ReferralCode />
        </Suspense>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "18px", marginTop: "32px" }}>
          <a className="badge" href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" aria-label="Get Delito on Google Play">
            <Image src="/images/makeover/google-play-badge.png" alt="Get Delito on Google Play" width={180} height={53} />
          </a>
          <Link href="/" style={{ fontWeight: 600, color: "#187427", textDecoration: "underline", textUnderlineOffset: "4px" }}>
            Explore Delito
          </Link>
        </div>
      </div>
    </main>
  );
}
