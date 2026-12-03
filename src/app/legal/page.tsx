import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Legal: Privacy Policy & Terms",
  description:
    "Privacy Policy and Terms & Conditions for the Delito customer, vendor and delivery partner apps. Delito is a sole proprietorship of Deepanshu Verma, Hathras.",
  alternates: {
    canonical: "/legal",
  },
};

const apps = [
  {
    slug: "customer",
    name: "Customer app",
    icon: "/delito_logo.jpeg",
    description: "Privacy policy and terms for customers who order food through the Delito app.",
    covers: "orders, refunds and data privacy",
  },
  {
    slug: "vendor",
    name: "Vendor and restaurant app",
    icon: "/vendor_logo.jpeg",
    description: "Legal documentation for restaurant partners and cloud kitchens listing on Delito.",
    covers: "onboarding, settlements and FSSAI compliance",
  },
  {
    slug: "delivery",
    name: "Delivery partner app",
    icon: "/deliveryman_logo.jpeg",
    description: "Terms and privacy policy for delivery executives and riders on the Delito platform.",
    covers: "earnings, COD policy and safety",
  },
];

export default function LegalHubPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="wrap page-head">
          <h1 className="h1">Privacy policy and terms</h1>
          <p className="lead">
            Delito runs three apps: Customer, Vendor and Delivery Partner. Each has its own privacy policy and terms.
            Choose your app below.
          </p>
        </section>

        <section className="wrap" style={{ paddingBottom: "88px" }}>
          {apps.map((app) => (
            <div className="app-row" key={app.slug}>
              <div className="app-icon">
                <Image src={app.icon} alt="" width={64} height={64} />
              </div>
              <div>
                <h2>{app.name}</h2>
                <p>{app.description}</p>
                <p style={{ fontSize: "14px", marginTop: "4px" }}>Covers {app.covers}.</p>
              </div>
              <div className="app-links">
                <Link className="btn btn-line" href={`/legal/${app.slug}?tab=privacy`}>
                  Privacy policy
                </Link>
                <Link className="btn btn-line" href={`/legal/${app.slug}?tab=terms`}>
                  Terms and conditions
                </Link>
              </div>
            </div>
          ))}

          <div className="panel" style={{ marginTop: "48px", maxWidth: "820px" }}>
            <h2 style={{ margin: "0 0 10px", fontSize: "20px", fontWeight: 700 }}>About these policies</h2>
            <p style={{ margin: 0, color: "#4E5F50", fontSize: "16px", lineHeight: 1.6 }}>
              All Delito legal documents are effective from <strong>26 April 2026</strong> (version 1.0). Delito is
              operated by <strong>Deepanshu Verma</strong>, a sole proprietor registered at Gali No-01 Verma Colony,
              Hathras, Uttar Pradesh 204101, India. For questions or grievances, contact{" "}
              <a href="mailto:teams@delitofoods.com" style={{ color: "#187427", fontWeight: 600 }}>
                teams@delitofoods.com
              </a>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
