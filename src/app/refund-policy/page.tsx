import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description:
    "Delito's refund and cancellation policy for food orders in Hathras: refunds, cancellations, payments and vendor settlements.",
  alternates: {
    canonical: "/refund-policy",
  },
};

const highlights = [
  {
    title: "5–7 business days",
    desc: "Standard refund processing time to your original payment method.",
  },
  {
    title: "Secure refunds",
    desc: "All refunds are processed through our secure, PCI-DSS compliant payment gateway.",
  },
  {
    title: "Instant Delito Credits",
    desc: "Opt for Delito Credits as an instant alternative to bank refunds, valid for 90 days.",
  },
  {
    title: "Report within 24 hours",
    desc: "Issues like wrong or poor-quality food must be reported within 24 hours of delivery.",
  },
];

const sections = [
  {
    title: "Part A — Customer Refund Policy",
    subsections: true,
    content: [],
  },
  {
    title: "1. Eligible Refund Scenarios",
    content: [
      "Order not delivered but marked as delivered by the delivery partner",
      "Incorrect item(s) delivered — item received does not match what was ordered",
      "Missing item(s) — part of your order was not included in the delivery",
      "Food received was spoiled, tampered with, or unfit for consumption",
      "Duplicate payment charged for the same order",
      "Successful payment made but order not confirmed or processed by the system",
      "Order cancelled by the customer within the 2-minute free cancellation window after placement",
    ],
  },
  {
    title: "2. Non-Eligible Refund Scenarios",
    content: [
      "Refunds will **NOT** be issued in the following circumstances:",
      "• Customer changes their mind after the 2-minute free cancellation window has expired",
      "• Customer ordered the wrong item, quantity, or restaurant",
      "• Refund complaint raised more than 24 hours after the order was marked as delivered",
      "• Order marked as delivered with confirmed customer sign-off or OTP verification",
      "• Subjective dissatisfaction with taste, spice level, portion size, or presentation that matches the menu description",
      "• Delivery delayed due to factors beyond Delito's control, including traffic, weather, road closures, or natural disasters",
      "• Account suspended or terminated at the time of the refund request",
    ],
  },
  {
    title: "3. How to Raise a Refund Request",
    content: [
      "**Step 1:** Open the Delito app and navigate to 'My Orders'.",
      "**Step 2:** Select the relevant order and tap 'Report an Issue'.",
      "**Step 3:** Choose the appropriate issue category (Missing Item, Wrong Item, Not Delivered, etc.).",
      "**Step 4:** Provide a brief description and attach photo evidence where applicable (especially for wrong or spoiled food complaints).",
      "**Step 5:** Submit the request. You will receive an acknowledgment within **2 hours**.",
      "**Step 6:** Delito's support team will investigate and communicate the resolution within **24–48 hours**.",
      "Refund requests can also be raised by contacting our support team at **Delitosupportt@gmail.com** or through the in-app chat.",
    ],
  },
  {
    title: "4. Refund Methods",
    content: [
      "**Original Payment Method:** Refunds for card, UPI, net banking, and wallet payments are credited back to the original payment source within **5–7 business days**.",
      "**Delito Credits:** In certain cases, Delito may offer instant Delito Credits (app wallet) as an alternative to bank refunds. Credits are valid for **90 days** from the date of issuance.",
      "**Cash on Delivery (COD):** Refunds for COD orders are issued as Delito Credits to your in-app wallet, as cash refunds cannot be processed digitally.",
      "**Duplicate Payments:** Duplicate payment refunds are processed within **3–5 business days** to the original payment source.",
    ],
  },
  {
    title: "5. Refund Investigation Process",
    content: [
      "Upon receiving a refund request, Delito will:",
      "• Review the order details, delivery logs, and GPS data",
      "• Contact the restaurant partner and/or delivery partner for their account of events",
      "• Assess any photographic or video evidence submitted by the customer",
      "• Cross-verify with payment gateway records in the case of payment disputes",
      "Delito's decision on refund eligibility, following a thorough investigation, is final. We reserve the right to deny refunds where evidence suggests misuse of the refund process.",
    ],
  },
  {
    title: "6. Refund Abuse Policy",
    content: [
      "Delito monitors refund request patterns to detect abuse. If a customer account shows an unusually high frequency of refund requests or patterns indicative of fraudulent claims, Delito reserves the right to:",
      "• Reject refund requests without investigation",
      "• Place restrictions on the customer's ability to place future orders",
      "• Permanently suspend the customer's account",
      "• Recover amounts previously refunded in cases where fraud is confirmed",
    ],
  },
  {
    title: "Part B — Vendor Refund & Chargeback Policy",
    subsections: true,
    content: [],
  },
  {
    title: "7. Customer Refunds Chargeable to Vendors",
    content: [
      "When a customer refund is approved by Delito following an investigation, the refund amount may be recovered from the vendor's settlement in the following cases:",
      "• Wrong item dispatched due to restaurant error",
      "• Item confirmed as missing at the time of packaging by restaurant staff",
      "• Food quality complaint upheld upon investigation where the issue is attributable to preparation or packaging",
      "• Order cancelled after acceptance due to stock unavailability or kitchen closure without timely notification",
      "• Post-acceptance cancellation by the restaurant without valid reason",
    ],
  },
  {
    title: "8. Chargeback Process",
    content: [
      "Chargebacks are deducted from the vendor's next applicable weekly settlement.",
      "Vendors will receive a detailed settlement statement reflecting all chargeback deductions with order references.",
      "Vendors may dispute a chargeback by raising a ticket at **Delitosupportt@gmail.com** within **7 days** of receiving the settlement statement.",
      "Delito will review the dispute and provide a resolution within **10 business days**.",
    ],
  },
  {
    title: "9. Scenarios Where Vendors Are NOT Charged",
    content: [
      "• Order cancelled by the customer before restaurant preparation has commenced",
      "• Delivery failure caused solely by the delivery partner (e.g., accident, non-delivery)",
      "• Platform technical error resulting in order duplication or system failure",
      "• Force majeure events such as natural disasters, bandhs, or government-imposed curfews",
    ],
  },
  {
    title: "Part C — Delivery Partner Deduction & Recovery Policy",
    subsections: true,
    content: [],
  },
  {
    title: "10. Situations Where Deductions May Apply",
    content: [
      "Deductions from a Delivery Partner's earnings may be made in the following situations:",
      "• Failure to remit Cash on Delivery (COD) amounts — the full COD amount will be recovered from earnings",
      "• Order confirmed as delivered but GPS and customer records indicate non-delivery — subject to investigation",
      "• Damage to food or packaging caused by negligent handling during delivery",
      "• Fraudulent order completion (marking orders as delivered without actual delivery)",
      "• Outstanding amounts for Delito-issued delivery equipment not returned upon termination",
    ],
  },
  {
    title: "11. COD Non-Remittance Policy",
    content: [
      "COD amounts must be remitted as per the process specified in the Delivery Partner app.",
      "Failure to remit COD amounts within the stipulated time will result in immediate deduction from earnings and may result in account suspension.",
      "Repeated COD non-remittance will be treated as fraud and may result in **permanent account termination and legal action**.",
    ],
  },
  {
    title: "12. General Provisions",
    content: [
      "Delito reserves the right to amend this Refund Policy at any time. Users will be notified of material changes via the app or email at least **7 days** before the changes take effect.",
      "This policy is governed by the laws of India. Disputes arising from refund decisions shall be resolved as per the dispute resolution mechanism stated in the respective Terms and Conditions.",
      "Delito's decision on all refund and chargeback matters, following a fair investigation, is final and binding.",
      "**Effective Date:** April 26, 2026 · **Version 1.0**",
    ],
  },
];

function renderLine(line: string) {
  const parts = line.split(/\*\*(.*?)\*\*/g);
  return parts.map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : <span key={i}>{part}</span>));
}

const sectionId = (title: string) =>
  title.toLowerCase().replace(/^part ([abc]).*/, "part-$1").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function RefundPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="wrap page-head">
          <h1 className="h1">Refund and cancellation policy</h1>
          <p className="lead">We want every order to be perfect. If something goes wrong, this is exactly how we make it right.</p>
          <p className="page-meta">Effective 26 April 2026, version 1.0</p>
          <div className="rules four" style={{ marginTop: "48px" }}>
            {highlights.map((h) => (
              <div className="rule" key={h.title} style={{ paddingBottom: "8px" }}>
                <h3>{h.title}</h3>
                <p>{h.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="wrap doc">
          <nav className="doc-nav" aria-label="Policy sections">
            {sections.map((sec) =>
              (sec as { subsections?: boolean }).subsections ? (
                <p className="group" key={sec.title}>
                  {sec.title.split(" — ")[1] ?? sec.title}
                </p>
              ) : (
                <a key={sec.title} href={`#${sectionId(sec.title)}`}>
                  {sec.title}
                </a>
              )
            )}
          </nav>

          <div className="doc-body">
            {sections.map((sec) =>
              (sec as { subsections?: boolean }).subsections ? (
                <h2 key={sec.title} id={sectionId(sec.title)} className="doc-part">
                  {sec.title.replace(" — ", ": ")}
                </h2>
              ) : (
                <section key={sec.title} id={sectionId(sec.title)} className="doc-sec prose">
                  <h2>{sec.title}</h2>
                  <ul>
                    {sec.content.map((line, idx) =>
                      line.trim().endsWith(":") ? (
                        <li key={idx} className="plain">
                          {renderLine(line)}
                        </li>
                      ) : (
                        <li key={idx}>{renderLine(line.replace(/^•\s*/, ""))}</li>
                      )
                    )}
                  </ul>
                </section>
              )
            )}

            <div className="band">
              <div>
                <h2>Need help with a refund?</h2>
                <p>Our support team is available every day from 9 AM to 10 PM IST.</p>
                <p style={{ marginTop: "6px", fontSize: "15px" }}>
                  Restaurants and delivery partners can also call or WhatsApp +91 74175 48430.
                </p>
              </div>
              <div className="band-actions">
                <a className="btn btn-w" href="mailto:Delitosupportt@gmail.com">
                  Contact support
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
