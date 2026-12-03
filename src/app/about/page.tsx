import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  BUSINESS_ADDRESS,
  FSSAI,
  GSTIN,
  OWNER_NAME,
  PHONE_DISPLAY,
  PHONE_TEL,
  PLAY_STORE_URL,
  SUPPORT_EMAIL,
  SUPPORT_HOURS,
  WHATSAPP_URL,
} from "@/lib/site";

const values = [
  {
    title: "Passion for food",
    desc: "Every meal we deliver is made with care, bringing the taste of home-cooked food to your doorstep.",
  },
  {
    title: "Eco-friendly packaging",
    desc: "We use biodegradable and sustainable packaging. We plant a tree with every order: good food, better planet.",
  },
  {
    title: "Hygiene first",
    desc: "From kitchen to doorstep we follow strict hygiene standards, and every partner restaurant is checked for quality.",
  },
  {
    title: "Curated menus",
    desc: "We partner with the best local vendors and restaurants to bring you a handpicked selection of dishes in town.",
  },
  {
    title: "Swift delivery",
    desc: "Our delivery network gets your food to you fresh, hot and on time.",
  },
  {
    title: "Sustainability driven",
    desc: "We work with eco-conscious vendors and greener logistics to keep our carbon footprint small.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="wrap page-head">
          <div className="page-split">
            <div>
              <h1 className="h1">About Delito, Hathras&apos;s own food delivery app</h1>
              <p className="lead">
                Delito (also written Delito Foods) is a food delivery app made in Hathras, Uttar Pradesh. We connect you
                with the restaurants and street food stalls you already love, and we never charge a delivery fee or a
                platform fee.
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "16px", marginTop: "32px", flexWrap: "wrap" }}>
                <a className="badge" href={PLAY_STORE_URL} aria-label="Get Delito on Google Play">
                  <Image src="/images/makeover/google-play-badge.png" alt="Get Delito on Google Play" width={180} height={53} preload />
                </a>
                <a className="btn btn-line" href={WHATSAPP_URL}>
                  Message us on WhatsApp
                </a>
              </div>
            </div>
            <div className="page-art ab-hero">
              <Image
                src="/images/makeover/partner-store.webp"
                alt="A Delito partner food shop"
                width={400}
                height={384}
                className="cut ab-store"
                preload
              />
              <Image
                src="/images/makeover/delivery-rider.webp"
                alt="Delito delivery rider on a scooter"
                width={250}
                height={293}
                className="cut ab-rider"
                preload
              />
              <p className="note ab-note1">
                Apni pasand ki dukaan,
                <br />
                ab app pe.
              </p>
            </div>
          </div>
        </section>

        <section className="wrap sec" style={{ paddingTop: "24px" }}>
          <div className="split">
            <div className="page-art ab-story">
              <Image
                src="/images/makeover/biryani.webp"
                alt="A plate of biryani with raita"
                width={360}
                height={346}
                className="cut ab-biryani"
              />
              <Image
                src="/images/makeover/momos-noodles.webp"
                alt="Momos and noodles with a dipping sauce"
                width={260}
                height={261}
                className="cut ab-momos"
              />
              <div className="note ab-note2">
                Packed in biodegradable boxes
                <svg width="60" height="46" viewBox="0 0 60 46" fill="none" stroke="#187427" strokeWidth="2" strokeLinecap="round" style={{ display: "block", margin: "6px 0 0 10px" }} aria-hidden="true">
                  <path d="M50 4C38 20 24 30 8 36" />
                  <path d="M16 28L8 36l11 2" />
                </svg>
              </div>
            </div>
            <div>
              <h2 className="h2">Born from a love for authentic food</h2>
              <div className="prose" style={{ marginTop: "24px", maxWidth: "560px" }}>
                <p>
                  Delito started from a simple wish: to serve delicious, authentic food to people who deserve the best. We
                  saw the gap between great local food vendors and the people craving their signature dishes, and we
                  decided to bridge it.
                </p>
                <p>
                  What sets us apart is doing things the right way. We follow strict hygiene practices across the whole
                  chain, from the kitchen to your door.
                </p>
                <p>
                  We are more than a delivery app. We want healthier eating, greener choices and neighbourhoods that come
                  together over a shared love for good food.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap sec" style={{ paddingTop: "24px" }}>
          <h2 className="h2">What we stand for</h2>
          <p className="lead" style={{ marginTop: "16px", maxWidth: "620px" }}>
            These principles guide everything we do, so every meal is a good experience for you and for the planet.
          </p>
          <div className="rules" style={{ marginTop: "40px" }}>
            {values.map((v) => (
              <div className="rule" key={v.title}>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="wrap sec" style={{ paddingTop: "8px" }}>
          <div className="band band-mascot">
            <div>
              <p className="note band-kicker">
                Team Delito
              </p>
              <blockquote className="band-quote">
                <p>
                  Our mission is simple: serve food that makes people smile, in a way that makes the planet smile too.
                </p>
              </blockquote>
            </div>
            <Image
              src="/images/makeover/delito-rider-mascot.webp"
              alt="Delito delivery rider mascot"
              width={190}
              height={295}
              className="cut support-mascot"
            />
          </div>
        </section>

        <section className="wrap sec" style={{ paddingTop: "24px" }}>
          <h2 className="h2">Who runs Delito</h2>
          <div className="prose" style={{ marginTop: "24px", maxWidth: "720px" }}>
            <p>
              Delito is a{" "}
              <strong>sole proprietorship owned and run by {OWNER_NAME}</strong>, based in Hathras, Uttar Pradesh. It
              trades under the name Delito, and the website is delitofoods.com. Delito is not a company or an LLP, and
              it has no connection with other businesses that use a similar name.
            </p>
            <p>
              We are registered for GST (GSTIN {GSTIN}) and hold FSSAI licence {FSSAI}. Our registered address is{" "}
              {BUSINESS_ADDRESS}.
            </p>
            <p>
              Delito serves Hathras city, with 40+ partner restaurants and food stalls on the app. You can download it
              free from <a href={PLAY_STORE_URL}>Google Play</a>.
            </p>
          </div>
        </section>

        <section className="wrap sec" style={{ paddingTop: "24px" }}>
          <h2 className="h2">We would love to hear from you</h2>
          <div className="contact-grid" style={{ marginTop: "36px" }}>
            <div className="rule">
              <h3>Visit us</h3>
              <p>{BUSINESS_ADDRESS}</p>
            </div>
            <div className="rule">
              <h3>Write to us</h3>
              <p>
                <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
              </p>
            </div>
            <div className="rule">
              <h3>Call or WhatsApp</h3>
              <p>
                <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>, {SUPPORT_HOURS}
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
