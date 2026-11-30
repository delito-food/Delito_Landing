"use client";

import React, { useEffect, useState } from "react";
import { getApp } from "firebase/app";
import { getFunctions, httpsCallable } from "firebase/functions";

interface LeaderboardEntry {
  userId: string;
  name: string;
  score: number;
}

interface LeaderboardResponse {
  success: boolean;
  leaderboard: LeaderboardEntry[];
  myRank?: number;
  myScore?: number;
}

interface DailyLeaderboardProps {
  referralCode?: string;
}

const MEDAL = ["#E0A800", "#9AA3A8", "#B8763A"];
const PRIZES = [
  { place: "1st place", prize: "₹200 free meal" },
  { place: "2nd place", prize: "₹100 free meal" },
  { place: "3rd place", prize: "1000 extra coins" },
];

export default function DailyLeaderboard({ referralCode }: DailyLeaderboardProps) {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [myRank, setMyRank] = useState<number | null>(null);
  const [myScore, setMyScore] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLeaderboard() {
      try {
        const functions = getFunctions(getApp());
        const getLeaderboard = httpsCallable<{ referralCode?: string }, LeaderboardResponse>(functions, "getDailyLeaderboard");
        const result = await getLeaderboard({ referralCode });

        if (result.data.success) {
          setLeaderboard(result.data.leaderboard);
          if (result.data.myRank !== undefined) setMyRank(result.data.myRank);
          if (result.data.myScore !== undefined) setMyScore(result.data.myScore);
        }
      } catch (error) {
        console.error("Failed to fetch leaderboard", error);
      } finally {
        setLoading(false);
      }
    }

    fetchLeaderboard();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return (
      <div aria-busy="true" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {[0, 1, 2].map((i) => (
          <div key={i} className="animate-pulse" style={{ height: "52px", borderRadius: "12px", background: "#EEF5EA" }} />
        ))}
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "12px" }}>
        <h3 style={{ margin: 0, fontSize: "20px", fontWeight: 700 }}>Top spinners today</h3>
        <span style={{ fontSize: "14px", color: "#4E5F50" }}>Resets at midnight</span>
      </div>

      {myRank !== null && (
        <div className="status ok" style={{ justifyContent: "space-between", marginTop: "16px" }}>
          <span>Your position: #{myRank}</span>
          <span>{myScore} coins</span>
        </div>
      )}

      <ol style={{ listStyle: "none", margin: "16px 0 0", padding: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
        {leaderboard.length === 0 ? (
          <li style={{ padding: "28px 0", textAlign: "center", color: "#4E5F50" }}>No spins today yet. Be the first.</li>
        ) : (
          leaderboard.map((entry, idx) => (
            <li
              key={entry.userId}
              style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "12px 16px", borderRadius: "12px", background: idx < 3 ? "#EEF5EA" : "#fff", border: "1px solid #DCE9D5" }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: "12px", minWidth: 0 }}>
                <span
                  style={{ flex: "none", width: "30px", height: "30px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "14px", background: idx < 3 ? MEDAL[idx] : "#EEF5EA", color: idx < 3 ? "#fff" : "#0E3F18" }}
                >
                  {idx + 1}
                </span>
                <span style={{ fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{entry.name}</span>
              </span>
              <span style={{ flex: "none", fontWeight: 700, color: "#187427" }}>{entry.score} coins</span>
            </li>
          ))
        )}
      </ol>

      <dl style={{ margin: "24px 0 0", paddingTop: "16px", borderTop: "1px solid #DCE9D5", display: "flex", flexDirection: "column", gap: "8px", fontSize: "15px" }}>
        {PRIZES.map((p, i) => (
          <div key={p.place} style={{ display: "flex", justifyContent: "space-between", gap: "12px" }}>
            <dt style={{ display: "flex", alignItems: "center", gap: "8px", color: "#4E5F50" }}>
              <span aria-hidden="true" style={{ width: "10px", height: "10px", borderRadius: "50%", background: MEDAL[i] }} />
              {p.place}
            </dt>
            <dd style={{ margin: 0, fontWeight: 700 }}>{p.prize}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
