"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import SpinWheel, { type SpinReward } from "@/components/SpinWheel";
import ReferralTracker from "@/components/ReferralTracker";
import DailyLeaderboard from "@/components/DailyLeaderboard";
import WalletInfo from "@/components/WalletInfo";
import { getApp } from "firebase/app";
import { getFunctions, httpsCallable } from "firebase/functions";
import "@/lib/firebase";

function Logo() {
  return (
    <Link href="/" aria-label="Delito home">
      <Image src="/images/makeover/delito-icon.png" alt="Delito" width={44} height={46} preload />
    </Link>
  );
}

export default function SpinTheWheelPage() {
  const [user, setUser] = useState<{ name: string; referralCode: string } | null>(null);
  const [isLeaderboardOpen, setIsLeaderboardOpen] = useState(false);
  const [name, setName] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [winMessage, setWinMessage] = useState<string | null>(null);

  useEffect(() => {
    // Opened from the app with ?name=...&refCode=... : skip the form.
    const params = new URLSearchParams(window.location.search);
    const urlName = params.get("name");
    const urlRefCode = params.get("refCode");
    if (urlName && urlRefCode) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setUser({ name: urlName, referralCode: urlRefCode });
    }
  }, []);

  useEffect(() => {
    if (!isLeaderboardOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsLeaderboardOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isLeaderboardOpen]);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && referralCode.trim()) {
      setUser({ name: name.trim(), referralCode: referralCode.trim() });
    }
  };

  const playSpinFn = async (): Promise<SpinReward> => {
    if (!user) throw new Error("Not logged in");
    const functions = getFunctions(getApp());
    const playSpinWheel = httpsCallable<{ referralCode: string; fullName: string }, { success: boolean; reward: SpinReward }>(
      functions,
      "playSpinWheel"
    );
    const result = await playSpinWheel({ referralCode: user.referralCode, fullName: user.name });
    if (result.data.success) {
      return result.data.reward;
    }
    throw new Error("Failed to spin");
  };

  const handleSpinResult = (reward: SpinReward) => {
    setWinMessage(`You won ${reward.coins} coins! (${reward.name})`);
    setRefreshTrigger((prev) => prev + 1);
    setTimeout(() => setWinMessage(null), 5000);
  };

  if (!user) {
    return (
      <main className="flex-1" style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "28px 20px 64px" }}>
        <Logo />
        <div style={{ width: "100%", maxWidth: "440px", marginTop: "56px" }}>
          <h1 className="h1" style={{ fontSize: "48px" }}>
            Spin and win
          </h1>
          <p className="lead" style={{ marginTop: "14px", fontSize: "18px" }}>
            Enter your details to claim your free daily spin.
          </p>

          <form onSubmit={handleJoin} style={{ display: "flex", flexDirection: "column", gap: "20px", marginTop: "32px" }}>
            <div>
              <label className="label" htmlFor="spin-name">
                Full name
              </label>
              <input id="spin-name" type="text" value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" className="field" placeholder="Your name" />
            </div>
            <div>
              <label className="label" htmlFor="spin-code">
                Your referral code
              </label>
              <input
                id="spin-code"
                type="text"
                value={referralCode}
                onChange={(e) => setReferralCode(e.target.value)}
                required
                autoComplete="off"
                className="field"
                placeholder="For example AB12CD"
                aria-describedby="spin-code-help"
              />
              <p id="spin-code-help" style={{ margin: "8px 0 0", fontSize: "14px", color: "#4E5F50" }}>
                You can find it on your profile in the Delito app.
              </p>
            </div>
            <button type="submit" className="btn btn-g" style={{ height: "56px", fontSize: "17px", marginTop: "4px" }}>
              Continue to the wheel
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1">
      <header className="wrap">
        <div className="nav">
          <Logo />
          <WalletInfo referralCode={user.referralCode} refreshTrigger={refreshTrigger} />
        </div>
      </header>

      <section className="wrap" style={{ paddingTop: "24px", paddingBottom: "88px" }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "24px", flexWrap: "wrap" }}>
          <div>
            <h1 className="h1" style={{ fontSize: "56px" }}>
              Spin the wheel
            </h1>
            <p className="lead" style={{ marginTop: "12px" }}>
              Welcome, {user.name}. Spin daily for free meals and coins.
            </p>
          </div>
          <button type="button" className="btn btn-line" onClick={() => setIsLeaderboardOpen(true)}>
            View leaderboard
          </button>
        </div>

        <div className="grid gap-12 lg:grid-cols-12" style={{ marginTop: "48px", alignItems: "center" }}>
          <div className="lg:col-span-7" style={{ display: "flex", justifyContent: "center" }}>
            <SpinWheel onSpinResult={handleSpinResult} playSpinFn={playSpinFn} disabled={false} />
          </div>
          <div className="lg:col-span-5">
            <ReferralTracker referralCode={user.referralCode} extraSpinsEarned={0} totalReferrals={0} />
          </div>
        </div>
      </section>

      <div aria-live="polite">
        {winMessage && (
          <div
            className="status ok"
            style={{ position: "fixed", top: "24px", left: "50%", transform: "translateX(-50%)", zIndex: 60, background: "#187427", color: "#fff", fontSize: "17px", padding: "16px 24px", boxShadow: "0 18px 36px -16px rgba(14,63,24,.55)" }}
          >
            {winMessage}
          </div>
        )}
      </div>

      {isLeaderboardOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="leaderboard-title"
          onClick={() => setIsLeaderboardOpen(false)}
          style={{ position: "fixed", inset: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", background: "rgba(8,20,10,.6)" }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ width: "100%", maxWidth: "560px", maxHeight: "85vh", display: "flex", flexDirection: "column", background: "#fff", borderRadius: "20px", overflow: "hidden" }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px", borderBottom: "1px solid #DCE9D5" }}>
              <h2 id="leaderboard-title" style={{ margin: 0, fontWeight: 800, fontStretch: "108%", fontSize: "26px" }}>
                Daily leaderboard
              </h2>
              <button type="button" className="arrow" onClick={() => setIsLeaderboardOpen(false)} aria-label="Close leaderboard" autoFocus>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <div data-lenis-prevent style={{ padding: "20px 24px 24px", overflowY: "auto" }}>
              <DailyLeaderboard referralCode={user.referralCode} />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
