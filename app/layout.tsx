import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Email Template A/B Performance Tracker",
  description: "Track email template open/click rates across campaigns to identify top performers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="bfaefcd0-3dd5-4063-ae78-97fa99f4c92c"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
