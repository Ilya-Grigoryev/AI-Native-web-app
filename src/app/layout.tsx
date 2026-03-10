import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TOWA Frontend Assessment",
  description: "Phase 1 foundation setup"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
