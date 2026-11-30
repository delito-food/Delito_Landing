import type { Metadata } from "next";
import LegalPageTemplate from "@/components/LegalPageTemplate";
import { customerDocs } from "@/lib/legalData";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Customer Privacy Policy & Terms",
  description: "Privacy Policy and Terms & Conditions for the Delito Customer App.",
};

export default function CustomerLegalPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <LegalPageTemplate
          appName="Customer app"
          appIcon="/delito_logo.jpeg"
          appColor="#25671E"
          docs={customerDocs}
        />
      </main>
      <Footer />
    </>
  );
}

