import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default:
      "Diboruwa Drone Delivery | Food, Grocery and Medicine Delivery for Hard-to-Reach Communities",
    template: "%s | Diboruwa Drone Delivery",
  },
  description:
    "Diboruwa's drone delivery is designed to serve communities, organizations, and local businesses in hard-to-reach places—from clinics and aid groups to shops and restaurants.",
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
