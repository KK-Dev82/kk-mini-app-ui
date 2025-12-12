import type { Metadata } from "next";
import { Auth0Provider } from "@auth0/nextjs-auth0/client";
import "./globals.css";
import MobileNav from "@/components/layouts/MobileNav";

export const metadata: Metadata = {
  title: "WLB App",
  description: "Work Location Based Application",
  manifest: "/manifest.json",
  // themeColor: "#2563eb",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "WLB App"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/icon-192x192.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Anuphan:wght@100..700&display=swap" rel="stylesheet" />
      </head>
      <body suppressHydrationWarning>
        <Auth0Provider>
          {children}
          <MobileNav />
        </Auth0Provider>
      </body>
    </html>
  );
}
