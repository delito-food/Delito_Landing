
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Delito: Hathras's Food Delivery App",
  description:
    "Delito (Delito Foods) is a food delivery app from Hathras, Uttar Pradesh, owned and run by Deepanshu Verma as a sole proprietorship. Learn who we are and how to reach us.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

