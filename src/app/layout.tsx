import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LongevityOS.ai | Global AI Cellular Age & Senolytics Anti-Aging Concierge",
  description: "Calculate biological DNAm age, senescent cell accumulation, and personalized mTOR / SIRT1 anti-aging stacks (Rapamycin, Metformin, NMN, Fisetin). Powered by DeepMind & PubMed science.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
