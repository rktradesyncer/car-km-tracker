import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Porsche KM Tracker",
  description: "Mile registration & driving dashboard for Ivan, Eduard and Rodin",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
