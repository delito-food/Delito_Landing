import Image from "next/image";
import Link from "next/link";
import Phone from "../Phone";
import RestaurantMarquee from "./RestaurantMarquee";
import { PHONE_TEL, PLAY_STORE_URL } from "@/lib/site";

export default function DownloadPanel() {
  return (
    <section className="wrap" style={{ paddingBottom: "8px" }}>
      <div className="dpanel">
        <div className="dphones">
          <Phone screen="hunger" className="a" threeD />
          <Phone screen="home" className="b" threeD />
        </div>
        <div className="dcopy">
          <h2 className="h2" style={{ color: "#FFFFFF" }}>Get Delito on Google Play</h2>
          <p className="dtext">Free to download. Your first order can be cash on delivery.</p>
          <a className="badge d-only" href={PLAY_STORE_URL} style={{ marginTop: "8px" }}>
            <Image src="/images/makeover/google-play-badge.png" alt="Get it on Google Play" width={180} height={53} />
          </a>
          <a className="pill pill-w m-only" href={PLAY_STORE_URL}>
            Get it on Google Play
          </a>
          <Image src="/images/makeover/delivery-rider.webp" alt="Delito delivery rider on a scooter" width={230} height={269} className="cut drider" />
        </div>
      </div>
      <RestaurantMarquee />
      <div className="partner">
        <div className="partner-store">
          <Image src="/images/makeover/partner-store.webp" alt="Illustration of a Delito partner shop with a green and yellow awning" width={300} height={288} />
        </div>
        <div>
          <h3 className="partner-title">Run a restaurant or a food stall?</h3>
          <p className="body" style={{ marginTop: "10px", maxWidth: "520px" }}>List your menu on Delito and pay a lower commission than on other apps, so your prices can stay honest.</p>
        </div>
        <div className="partner-actions">
          <Link className="btn btn-g" href="/partner">
            See how to sell on Delito
          </Link>
          <a className="partner-call" href={PHONE_TEL}>
            or call to get listed
          </a>
        </div>
      </div>
    </section>
  );
}
