import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IPOCheck India — Check IPO Allotment Status",
  description: "A simple, secure way to find IPO allotment status in India.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
