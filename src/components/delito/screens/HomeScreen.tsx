/* HomeScreen, ported from the design canvas. Static markup: sizes are in screen pixels (360 x 800). */
import Image from "next/image";

export default function HomeScreen() {
  return (
    <div style={{ position: "relative", width: "360px", height: "800px", overflow: "hidden", background: "#FBF7EF", fontFamily: "var(--font-roboto)" }}>
      <Image src="/images/makeover/app-home-screen.jpg" alt="Delito app home screen: orange header with the delivery address and 940 coins, the Garma Garam banner, search with a veg toggle, Trending Now, and the bottom bar with the Hunger Game coin" width={360} height={800} style={{ display: "block", width: "360px", height: "800px" }} preload />
    </div>
  );
}
