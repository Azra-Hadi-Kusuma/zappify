import type { Metadata } from "next";
import EarlyAccess from "@/components/EarlyAccess";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Early Access Console — Zappify",
  description:
    "Check your waitlist position, invite friends to move up the line, and get a first look at the Signal Console.",
  robots: { index: false, follow: true },
};

export default function EarlyAccessPage() {
  return (
    <>
      <EarlyAccess />
      <Footer />
    </>
  );
}
