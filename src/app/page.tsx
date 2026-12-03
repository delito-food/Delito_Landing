import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Hero from "@/components/delito/home/Hero";
import PriceCompare from "@/components/delito/home/PriceCompare";
import Features from "@/components/delito/home/Features";
import HungerGame from "@/components/delito/home/HungerGame";
import OrderCta from "@/components/delito/home/OrderCta";
import HowItWorks from "@/components/delito/home/HowItWorks";
import Reviews from "@/components/delito/home/Reviews";
import Faq from "@/components/delito/home/Faq";
import DownloadPanel from "@/components/delito/home/DownloadPanel";

export const metadata: Metadata = {
  title: {
    absolute: "Delito Foods: Food Delivery App in Hathras | No Delivery Fee",
  },
  description:
    "Delito is Hathras's own food delivery app. Order from 40+ local restaurants and street food stalls with no delivery fee and no platform fee. Download Delito on Google Play.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top" className="flex-1">
        <Hero />
        <PriceCompare />
        <Features />
        <HungerGame />
        <OrderCta />
        <HowItWorks />
        <Reviews />
        <Faq />
        <DownloadPanel />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
