import Link from "next/link";
import { PHONE_DISPLAY, SUPPORT_EMAIL } from "@/lib/site";

const QUESTIONS: { q: string; a: string }[][] = [
  [
    {
      q: "Is delivery really free?",
      a: "Yes. Delito doesn't add a delivery fee or a platform fee. You pay for the food and taxes, and you see the full total before you place the order.",
    },
    {
      q: "Can I pay cash on delivery?",
      a: "Yes. Your first order can be cash on delivery: pay the rider at your door. You can also pay by UPI, which is secured by Razorpay.",
    },
    {
      q: "How fast is delivery?",
      a: "Once the rider picks up your food, it reaches you in about 10 minutes. The app shows the estimated time before you order, and you can follow the rider on a live map.",
    },
  ],
  [
    {
      q: "Why are prices lower than on other apps?",
      a: "Delito charges restaurants a smaller commission, so they don't have to raise menu prices to cover it. Dishes stay close to their counter price, and we don't add fees on top.",
    },
    {
      q: "How does the Hunger Game work?",
      a: "Every delivered order moves you one level up. The five rewards are ₹30 off your first order above ₹149, free delivery on your second order, a mystery coupon, a coupon that applies itself on your fourth order, and a ₹9 steal deal on an item worth up to ₹49.",
    },
    {
      q: "Who do I contact if something goes wrong?",
      a: `Call ${PHONE_DISPLAY} or message us on WhatsApp. A person from the Delito team answers every day from 9 AM to 10 PM. You can also email ${SUPPORT_EMAIL}.`,
    },
  ],
];

function Plus() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#187427" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <path className="v" d="M12 5v14" />
      <path d="M5 12h14" />
    </svg>
  );
}

export default function Faq() {
  return (
    <section id="faq" className="wrap sec" style={{ paddingTop: "24px" }}>
      <h2 className="h2" style={{ marginBottom: "36px" }}>Frequently asked questions</h2>
      <div className="faq">
        {QUESTIONS.map((col, ci) => (
          <div className="faq-col" key={ci}>
            {col.map((item, i) => (
              <details className="qa" key={item.q} open={ci === 0 && i === 0}>
                <summary className="qa-q">
                  {item.q}
                  <Plus />
                </summary>
                <p className="qa-a">{item.a}</p>
              </details>
            ))}
          </div>
        ))}
      </div>
      <Link className="faq-more" href="/faq">
        See all questions
      </Link>
    </section>
  );
}
