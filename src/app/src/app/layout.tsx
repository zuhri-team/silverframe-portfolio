import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SILVERFRAME® — Creative Studio",
  description:
    "A creative portfolio showcasing design, visual storytelling, and motion graphics.",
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
