import Image from "next/image";

export default function PriceCompare() {
  return (
    <section id="menu" className="wrap sec" style={{ paddingTop: "40px" }}>
      <div className="split">
        <div className="about-art">
          <Image src="/images/makeover/south-indian-thali.webp" alt="A South Indian thali with dosa, idli, vada, sambar and chutneys" width={370} height={369} className="cut about-thali" />
          <Image src="/images/makeover/delito-rider-mascot.webp" alt="Delito rider mascot in a green jacket carrying the Delito delivery box" width={290} height={450} className="about-mascot" />
          <p className="about-note note">
            Look for the
            <br />
            green box.
          </p>
        </div>
        <div>
          <h2 className="h2">Why Delito costs less</h2>
          <p className="lead" style={{ marginTop: "20px", maxWidth: "560px" }}>Most delivery apps add a delivery fee, a platform fee and a higher menu price. Delito charges restaurants a smaller commission, so dishes stay close to their counter price, and we don&apos;t add fees on top.</p>
          <div className="prices num">
            <div className="price-row price-head">
              <span>Dish</span>
              <span style={{ textAlign: "right" }}>Other apps</span>
              <span style={{ textAlign: "right" }}>Delito</span>
            </div>
            <div className="price-row">
              <span>Chicken Biryani</span>
              <span className="old">₹350</span>
              <span className="new">₹228</span>
            </div>
            <div className="price-row">
              <span>Paneer Butter Masala</span>
              <span className="old">₹280</span>
              <span className="new">₹182</span>
            </div>
            <div className="price-row">
              <span>Chole Bhature</span>
              <span className="old">₹180</span>
              <span className="new">₹117</span>
            </div>
            <div className="price-row">
              <span>Masala Dosa</span>
              <span className="old">₹150</span>
              <span className="new">₹98</span>
            </div>
          </div>
          <p className="prices-note">Same restaurants, same dishes. Prices from partner menus.</p>
        </div>
      </div>
    </section>
  );
}
