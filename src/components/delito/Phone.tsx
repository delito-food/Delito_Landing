import type { CSSProperties } from "react";
import HomeScreen from "./screens/HomeScreen";
import PocketScreen from "./screens/PocketScreen";
import TrackScreen from "./screens/TrackScreen";
import CheckoutScreen from "./screens/CheckoutScreen";
import HungerScreen from "./screens/HungerScreen";
import VendorOrderScreen from "./screens/VendorOrderScreen";
import VendorEarningsScreen from "./screens/VendorEarningsScreen";

export type ScreenName = "home" | "pocket" | "track" | "checkout" | "hunger" | "vendorOrder" | "vendorEarnings";

const SCREENS: Record<ScreenName, () => React.JSX.Element> = {
  home: HomeScreen,
  pocket: PocketScreen,
  track: TrackScreen,
  checkout: CheckoutScreen,
  hunger: HungerScreen,
  vendorOrder: VendorOrderScreen,
  vendorEarnings: VendorEarningsScreen,
};

const LABELS: Record<ScreenName, string> = {
  home: "Delito app home screen",
  pocket: "PocketEats screen in the Delito app with meals under ₹99",
  checkout: "Delito checkout screen with no delivery fee and no platform fee",
  track: "Live rider tracking screen in the Delito app",
  hunger: "Hunger Game screen in the Delito app",
  vendorOrder: "Delito Vendor app: a new order is accepted with one slide, marked ready with a second, and leaves a pickup PIN for the rider",
  vendorEarnings: "Earnings summary in the Delito Vendor app",
};

/* Body slabs, back to front. Stacked a few px apart they give a tilted frame its thickness.
   Only 3D phones draw them; flat phones are a single 2D frame. */
const SLABS: [string, number][] = [
  ["#2c2e31", -14], ["#4b4e52", -10], ["#686c70", -6], ["#7b7f83", -2],
  ["#7e8286", 2], ["#707478", 6], ["#55595d", 10],
];
const BUTTON_Z = [4, -4];
const BUTTON_BG = "linear-gradient(90deg, #2a2c2f, #8a8e92 60%, #4a4d51)";
const fill: CSSProperties = { position: "absolute", inset: 0 };

/**
 * Android phone frame at 386 x 826 with a 360 x 800 screen.
 * 3D phones (threeD) take their tilt from the --ry / --rx custom properties set in globals.css;
 * every other phone is a flat 2D frame.
 */
export function Droid({ screen, threeD = false }: { screen: ScreenName; threeD?: boolean }) {
  const Screen = SCREENS[screen];
  const lightStatus = screen === "pocket" || screen === "hunger" || screen === "home";
  const sb = lightStatus ? "#FFFFFF" : "#16130F";
  const gesture = screen === "hunger" ? "rgba(255,255,255,.85)" : "rgba(22,19,15,.85)";

  return (
    <div
      aria-hidden="true"
      style={{ position: "relative", width: 386, height: 826, fontFamily: "var(--font-roboto)", ...(threeD ? { perspective: 2400, perspectiveOrigin: "50% 45%" } : null) }}
    >
      <div
        style={{ position: "absolute", left: "6%", right: "6%", bottom: -34, height: 60, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(14,40,18,.30), rgba(14,40,18,0))", pointerEvents: "none" }}
      />
      <div
        className="droid-body"
        style={
          threeD
            ? { ...fill, transformStyle: "preserve-3d", transform: "rotateY(var(--ry)) rotateX(var(--rx)) rotateZ(0deg)" }
            : { ...fill, borderRadius: 56, boxShadow: "0 26px 34px -22px rgba(14,40,18,.5), 0 10px 16px -10px rgba(0,0,0,.3)" }
        }
      >
        {threeD &&
          SLABS.map(([bg, z], i) => (
            <div
              key={z}
              style={{ ...fill, borderRadius: 56, background: bg, transform: `translateZ(${z}px)`, boxShadow: i === 0 ? "0 36px 60px -26px rgba(14,40,18,.55), 0 14px 26px -14px rgba(0,0,0,.35)" : undefined }}
            />
          ))}
        {(threeD ? BUTTON_Z : [0]).map((z) => (
          <div key={z}>
            <div style={{ position: "absolute", right: -4, top: 166, width: 8, height: 64, borderRadius: 4, background: BUTTON_BG, transform: threeD ? `translateZ(${z}px)` : undefined }} />
            <div style={{ position: "absolute", right: -4, top: 262, width: 8, height: 112, borderRadius: 4, background: BUTTON_BG, transform: threeD ? `translateZ(${z}px)` : undefined }} />
          </div>
        ))}
        <div style={{ ...fill, transform: threeD ? "translateZ(14px)" : undefined }}>
          <div
            style={{ ...fill, borderRadius: 56, background: "linear-gradient(150deg, #8a8e93 0%, #3a3d40 18%, #63676b 40%, #26282a 62%, #5a5e62 84%, #2e3033 100%)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,.32), inset 0 0 0 2px rgba(0,0,0,.35)" }}
          />
          {/* antenna lines */}
          <div style={{ position: "absolute", left: 0, top: 96, width: 3, height: 3, background: "#1a1b1d" }} />
          <div style={{ position: "absolute", right: 0, top: 96, width: 3, height: 3, background: "#1a1b1d" }} />
          <div style={{ position: "absolute", left: 0, bottom: 96, width: 3, height: 3, background: "#1a1b1d" }} />
          <div style={{ position: "absolute", right: 0, bottom: 96, width: 3, height: 3, background: "#1a1b1d" }} />
          <div
            style={{ position: "absolute", left: 3, top: 3, right: 3, bottom: 3, borderRadius: 53, background: "#050607", boxShadow: "inset 0 0 0 1px #000, inset 0 0 0 2px rgba(255,255,255,.05)" }}
          />
          <div style={{ position: "absolute", left: 13, top: 13, width: 360, height: 800, borderRadius: 44, overflow: "hidden", background: "#FBF7EF" }}>
            <Screen />
            <StatusBar color={sb} />
            <div
              style={{ position: "absolute", left: "50%", top: 10, width: 13, height: 13, marginLeft: -6.5, borderRadius: "50%", background: "radial-gradient(circle at 36% 34%, #3a4658 0, #11151b 34%, #000 70%)", boxShadow: "0 0 0 1.5px #0b0c0e, 0 0 0 2.5px rgba(255,255,255,.05)", zIndex: 6 }}
            />
            {screen !== "home" && (
              <div style={{ position: "absolute", left: "50%", bottom: 8, width: 108, height: 4, marginLeft: -54, borderRadius: 2, background: gesture, zIndex: 6 }} />
            )}
            <div
              style={{ ...fill, borderRadius: 44, background: "linear-gradient(118deg, rgba(255,255,255,.14) 0%, rgba(255,255,255,.04) 24%, rgba(255,255,255,0) 38%, rgba(255,255,255,0) 72%, rgba(255,255,255,.05) 100%)", pointerEvents: "none", zIndex: 7 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusBar({ color }: { color: string }) {
  return (
    <div
      style={{ position: "absolute", left: 0, right: 0, top: 0, height: 32, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 22px 0 26px", color, fontSize: 14, fontWeight: 500, letterSpacing: ".1px", zIndex: 5 }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span>8:14</span>
        <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true">
          <path d="M7.2 0L1 8h4l-1.2 6L11 5.6H7z" fill="currentColor" />
        </svg>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
          <path d="M4 7h16v10H4z" />
          <path d="M4 7l8 6 8-6" />
        </svg>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <svg width="16" height="14" viewBox="0 0 16 14" aria-hidden="true">
          <path d="M8 13.2L.4 4.6a11 11 0 0 1 15.2 0z" fill="currentColor" />
        </svg>
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
          <path d="M13.5 .5v13H.5z" fill="currentColor" />
        </svg>
        <svg width="22" height="12" viewBox="0 0 22 12" aria-hidden="true">
          <rect x=".75" y=".75" width="18" height="10.5" rx="3" fill="none" stroke="currentColor" strokeWidth="1.3" opacity=".55" />
          <rect x="2.4" y="2.4" width="11.6" height="7.2" rx="1.6" fill="currentColor" />
          <rect x="20" y="4" width="1.6" height="4" rx=".8" fill="currentColor" opacity=".55" />
        </svg>
        <span style={{ fontSize: 13 }}>78%</span>
      </div>
    </div>
  );
}

/**
 * A phone placed on the page: `.ph` sets the box and scale (--s), `.ph-in` scales the frame.
 * Pass className for the placement class (hero-phone, up, down, back, front, a, b ...).
 */
export default function Phone({
  screen,
  className = "",
  style,
  innerStyle,
  threeD = false,
}: {
  screen: ScreenName;
  className?: string;
  style?: CSSProperties;
  innerStyle?: CSSProperties;
  /** Tilted 3D frame (hero and download panel). Every other phone is a flat 2D frame, which is much cheaper to render. */
  threeD?: boolean;
}) {
  return (
    <div className={`ph ${className}`.trim()} style={style} role="img" aria-label={LABELS[screen]}>
      <div className="ph-in" style={innerStyle}>
        <Droid screen={screen} threeD={threeD} />
      </div>
    </div>
  );
}
