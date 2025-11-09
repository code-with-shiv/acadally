import { Inter } from "next/font/google";
import Script from "next/script";
import MoengageProvider from "../app/components/MoengageProvider.jsx"; // Create this file

import "./globals.css";
import Maintenance from "../app/components/studentcomponent/Maintenance.jsx";
const inter = Inter({ subsets: ["latin"] });
const isUnderMaintenance = process.env.NEXT_PUBLIC_MAINTENANCE_MODE == 'true';
export const metadata = {
  title: "Acadally",
  description: "Acadally - Learning Platform",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Acadally",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({ children }) {
  return (
    
    <html lang="en">
      <head>
        <link rel="icon" href="/images/Acadally_Logo_colleps.svg" type="image/svg+xml" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#000000" />
        <link rel="apple-touch-icon" href="/icon-192x192.png" />
      </head>
      <body className={inter.className}>
        <MoengageProvider />
        {isUnderMaintenance ? <Maintenance /> : children} 
      </body>
    </html>
    
  );
}
