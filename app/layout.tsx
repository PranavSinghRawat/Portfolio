import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pranav Anand Singh Rawat | Full-Stack AI Developer",
  description:
    "Portfolio of Pranav Anand Singh Rawat, a full-stack AI developer building local-first AI systems, full-stack products, and privacy-focused software.",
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
