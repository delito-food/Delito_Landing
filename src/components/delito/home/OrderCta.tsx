import BlurText from "../BlurText";
import Image from "next/image";
import Phone from "../Phone";
import { PLAY_STORE_URL } from "@/lib/site";

export default function OrderCta() {
  return (
    <section className="wrap sec">
      <div className="split mid">
        <div className="mid-copy">
          <BlurText className="h2" text="Hungry right now? Pay when it arrives." />
          <p className="lead">Your first order can be cash on delivery. Pick a restaurant, check the bill, and pay the rider at your door.</p>
          <a className="badge d-only" href={PLAY_STORE_URL} style={{ marginTop: "6px" }}>
            <Image src="/images/makeover/google-play-badge.png" alt="Get it on Google Play" width={180} height={53} />
          </a>
          <a className="pill m-only" href={PLAY_STORE_URL}>
            Get it on Google Play
          </a>
        </div>
        <div className="mid-art">
          <Phone screen="pocket" className="back" />
          <Phone screen="checkout" className="front" />
        </div>
        <Image src="/images/makeover/chole-bhature.webp" alt="Chole bhature" width={300} height={201} className="cut mid-cut" />
      </div>
    </section>
  );
}
