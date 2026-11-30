import BlurText from "../BlurText";
import Phone from "../Phone";

export default function Features() {
  return (
    <section id="services" className="wrap sec" style={{ paddingTop: "24px" }}>
      <div className="sec-head center" style={{ maxWidth: "640px" }}>
        <BlurText className="h2" text="What you get with Delito" />
        <p className="lead">Everything here is already in the Delito app on Google Play.</p>
      </div>
      <div className="feat">
        <article className="fcard">
          <Phone screen="home" className="up" />
          <div className="ftext bottom">
            <h3 className="h3">Your local favourites, one tap away</h3>
            <p className="body">40+ street stalls and restaurants you already know, at prices close to their counter.</p>
          </div>
        </article>
        <article className="fcard">
          <div className="ftext top">
            <h3 className="h3">Meals under ₹99</h3>
            <p className="body">PocketEats lists full meals and snacks under ₹99 from places near you.</p>
          </div>
          <Phone screen="pocket" className="down" />
        </article>
        <article className="fcard">
          <Phone screen="checkout" className="up" />
          <div className="ftext bottom">
            <h3 className="h3">No delivery fee. No platform fee.</h3>
            <p className="body">You see the full bill before you pay. Food and taxes, nothing added on top.</p>
          </div>
        </article>
        <article className="fcard">
          <div className="ftext top">
            <h3 className="h3">Watch your rider</h3>
            <p className="body">Follow the rider on a live map. After pickup, food reaches you in about 10 minutes.</p>
          </div>
          <Phone screen="track" className="down" />
        </article>
      </div>
    </section>
  );
}
