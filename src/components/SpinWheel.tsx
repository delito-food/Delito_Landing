"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

/* Segment order and angles must match the playSpinWheel cloud function, which returns the winning index. */
const SEGMENTS = [
  { name: "Small Win", coins: 25, color: "#0E3F18", textColor: "#ffffff" },
  { name: "Lucky", coins: 50, color: "#187427", textColor: "#ffffff" },
  { name: "Nice!", coins: 75, color: "#FFCC00", textColor: "#0E3F18" },
  { name: "Big Win", coins: 100, color: "#EEF5EA", textColor: "#0E3F18" },
  { name: "Super Win", coins: 150, color: "#0E3F18", textColor: "#ffffff" },
  { name: "Mega Win", coins: 250, color: "#187427", textColor: "#ffffff" },
  { name: "Jackpot", coins: 500, color: "#FFCC00", textColor: "#0E3F18" },
  { name: "BIG JACKPOT", coins: 1000, color: "#EEF5EA", textColor: "#0E3F18" },
];

export type SpinReward = { index: number; name: string; coins: number };

interface SpinWheelProps {
  onSpinResult: (reward: SpinReward) => void;
  playSpinFn: () => Promise<SpinReward>;
  disabled: boolean;
}

export default function SpinWheel({ onSpinResult, playSpinFn, disabled }: SpinWheelProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);

  const handleSpin = async () => {
    if (disabled || isSpinning) return;
    setIsSpinning(true);

    try {
      // 1. Call backend to get the result before starting the animation
      const result = await playSpinFn();
      const targetIndex = result.index;

      // 2. Calculate rotation so the winning segment stops under the pointer at the top
      const spins = 5;
      const segmentAngle = 360 / SEGMENTS.length;
      const offsetToCenter = segmentAngle / 2;
      const randomOffset = Math.floor(Math.random() * (segmentAngle - 10)) - (segmentAngle / 2 - 5);
      const targetRotation =
        rotation + 360 * spins - targetIndex * segmentAngle - offsetToCenter + randomOffset - (rotation % 360);

      setRotation(targetRotation);

      // Wait for the 5s animation to finish
      setTimeout(() => {
        setIsSpinning(false);
        onSpinResult(result);
      }, 5000);
    } catch (error: unknown) {
      console.error(error);
      setIsSpinning(false);
      alert(
        (error instanceof Error && error.message) ||
          "Failed to spin. Please try again or check if you have spins available."
      );
    }
  };

  const angle = 360 / SEGMENTS.length;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div className="relative" style={{ paddingTop: "18px" }}>
        {/* Pointer */}
        <svg
          width="34"
          height="40"
          viewBox="0 0 34 40"
          aria-hidden="true"
          style={{ position: "absolute", left: "50%", top: 0, marginLeft: "-17px", zIndex: 30, filter: "drop-shadow(0 3px 4px rgba(14,63,24,.35))" }}
        >
          <path d="M17 39L2 8a15 15 0 0 1 30 0z" fill="#C8372D" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
        </svg>

        <div
          className="relative h-[300px] w-[300px] md:h-[420px] md:w-[420px]"
          style={{ borderRadius: "50%", padding: "10px", background: "#0E3F18", boxShadow: "0 24px 48px -24px rgba(14,63,24,.6)" }}
        >
          <motion.div
            className="relative h-full w-full overflow-hidden"
            style={{ borderRadius: "50%", border: "3px solid #FFCC00" }}
            animate={{ rotate: rotation }}
            transition={{ duration: 5, ease: [0.15, 0.85, 0.35, 1] }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: `conic-gradient(${SEGMENTS.map((s, i) => `${s.color} ${i * angle}deg ${(i + 1) * angle}deg`).join(", ")})`,
              }}
            />

            {SEGMENTS.map((segment, idx) => (
              <React.Fragment key={`segment-${idx}`}>
                <div
                  className="absolute left-1/2 top-0 h-1/2 origin-bottom"
                  style={{ width: "2px", marginLeft: "-1px", background: "rgba(255,255,255,.55)", transform: `rotate(${idx * angle}deg)` }}
                />
                <div
                  className="absolute left-1/2 top-0 z-10 flex h-1/2 w-14 origin-bottom items-start justify-center pt-7 md:pt-11"
                  style={{ marginLeft: "-28px", transform: `rotate(${idx * angle + angle / 2}deg)`, color: segment.textColor }}
                >
                  <span style={{ fontWeight: 800, fontStretch: "110%", fontSize: "clamp(15px, 2.4vw, 22px)" }}>{segment.coins}</span>
                </div>
              </React.Fragment>
            ))}

            {/* Hub */}
            <div
              className="absolute left-1/2 top-1/2 z-20 flex items-center justify-center"
              style={{ width: "68px", height: "68px", margin: "-34px 0 0 -34px", borderRadius: "50%", background: "#fff", border: "4px solid #0E3F18" }}
            >
              <div style={{ width: "26px", height: "26px", borderRadius: "50%", background: "#FFCC00" }} />
            </div>
          </motion.div>
        </div>
      </div>

      <button
        type="button"
        onClick={handleSpin}
        disabled={disabled || isSpinning}
        className="btn btn-g"
        style={{ marginTop: "36px", height: "60px", padding: "0 44px", fontSize: "18px" }}
      >
        {isSpinning ? "Spinning…" : "Spin now"}
      </button>
    </div>
  );
}
