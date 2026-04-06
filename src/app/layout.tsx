import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Calderfields Golf & Country Club | Walsall, West Midlands",
  description: "Calderfields Golf & Country Club offers an 18-hole parkland course, luxury log cabins, fine dining, and exceptional facilities in Walsall, West Midlands. Established 1983.",
  keywords: "golf club, Walsall, West Midlands, golf course, country club, log cabins, weddings, conferences, golf membership",
  openGraph: {
    title: "Calderfields Golf & Country Club",
    description: "18-hole parkland course with luxury accommodation and exceptional facilities",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <body className="antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
