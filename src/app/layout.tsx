import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ADGO Ventures | Building What Moves Tomorrow",
  description:
    "A venture platform for bold ideas, meaningful progress and a future built together.",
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