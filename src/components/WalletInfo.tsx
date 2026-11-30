"use client";

import React, { useEffect, useState } from "react";
import { getApp } from "firebase/app";
import { getFunctions, httpsCallable } from "firebase/functions";

interface WalletInfoProps {
  referralCode: string;
  refreshTrigger: number;
}

interface Transaction {
  id: string;
  coins: number;
  expiresAt: string;
  type: string;
}

interface WalletResponse {
  success: boolean;
  totalCoins: number;
  transactions: Transaction[];
}

export default function WalletInfo({ referralCode, refreshTrigger }: WalletInfoProps) {
  const [totalCoins, setTotalCoins] = useState<number>(0);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!referralCode) return;

    async function fetchWallet() {
      try {
        const functions = getFunctions(getApp());
        const getWalletInfo = httpsCallable<{ referralCode: string }, WalletResponse>(functions, "getWalletInfoByReferral");
        const result = await getWalletInfo({ referralCode });

        if (result.data.success) {
          setTotalCoins(result.data.totalCoins);
          setTransactions(result.data.transactions);
        }
      } catch (error) {
        console.error("Error fetching wallet info:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchWallet();
  }, [referralCode, refreshTrigger]);

  if (loading) {
    return <div className="animate-pulse" style={{ width: "140px", height: "48px", borderRadius: "999px", background: "#EEF5EA" }} />;
  }

  const hasExpiring = transactions.length > 0;

  return (
    <div style={{ position: "relative" }}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={hasExpiring ? isOpen : undefined}
        style={{ display: "flex", alignItems: "center", gap: "10px", height: "48px", padding: "0 18px 0 8px", borderRadius: "999px", background: "#EEF5EA", border: "1px solid #DCE9D5", cursor: hasExpiring ? "pointer" : "default" }}
      >
        <span aria-hidden="true" style={{ width: "32px", height: "32px", borderRadius: "50%", background: "#FFCC00", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: "#0E3F18", fontSize: "15px" }}>
          D
        </span>
        <span style={{ fontWeight: 700, fontSize: "16px" }}>
          {totalCoins} <span style={{ fontWeight: 500, color: "#4E5F50" }}>coins</span>
        </span>
        {hasExpiring && (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: isOpen ? "rotate(180deg)" : undefined }}>
            <path d="M6 9l6 6 6-6" />
          </svg>
        )}
      </button>

      {isOpen && hasExpiring && (
        <div style={{ position: "absolute", top: "calc(100% + 10px)", right: 0, zIndex: 50, width: "260px", background: "#fff", border: "1px solid #DCE9D5", borderRadius: "16px", padding: "16px", boxShadow: "0 18px 36px -18px rgba(14,63,24,.35)" }}>
          <p style={{ margin: "0 0 10px", fontSize: "14px", fontWeight: 600, color: "#4E5F50" }}>Expiring soon</p>
          <ul data-lenis-prevent style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "6px", maxHeight: "192px", overflowY: "auto" }}>
            {transactions.slice(0, 5).map((tx) => {
              const expiresDate = new Date(tx.expiresAt);
              const daysLeft = Math.ceil((expiresDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
              return (
                <li key={tx.id} style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", borderRadius: "10px", background: "#EEF5EA", fontSize: "15px" }}>
                  <span style={{ fontWeight: 700 }}>{tx.coins} coins</span>
                  <span style={{ color: "#4E5F50" }}>
                    in {daysLeft} day{daysLeft !== 1 ? "s" : ""}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
