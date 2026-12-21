import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Olamide Salau | Email Marketing & Automation",
  description: "Email marketing, customer journeys and automation portfolio of Olamide Salau.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}