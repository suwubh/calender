import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Summit Calendar",
  description:
    "An interactive wall-calendar concept built with Next.js for a frontend engineering challenge.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
