import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mehwa Farms — Nurturing Nature, Feeding Community",
  description:
    "Mehwa Farms is a modern farm rooted in sustainable practices, community values, and seasonal transparency. Fresh produce grown with intention.",
  keywords: ["farm", "organic", "sustainable", "produce", "community", "Mehwa Farms"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Lora:wght@400;600;700&family=Inter:wght@300;400;500;600&family=Montserrat:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
