import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CertificateVerify from "@/components/CertificateVerify";

export const metadata: Metadata = {
  title: "Verify Certificate",
  description:
    "Verify the authenticity of a certificate issued by Delito. Enter your Certificate ID to view and download the legitimate document.",
  robots: { index: false, follow: false },
};

export default function CertificatePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <CertificateVerify />
      </main>
      <Footer />
    </>
  );
}
