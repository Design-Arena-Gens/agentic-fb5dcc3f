import type { Metadata } from "next";
import { EB_Garamond, Inter } from "next/font/google";
import "./globals.css";

const headingFont = EB_Garamond({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-heading"
});

const bodyFont = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body"
});

export const metadata: Metadata = {
  title: "Ritual Grounds — Coffee Menu",
  description: "Explore the Ritual Grounds coffee shop menu featuring signature espresso, cold brews, and artisan pastries."
};

type RootLayoutProps = {
  children: React.ReactNode;
};

const RootLayout = ({ children }: RootLayoutProps) => (
  <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
    <body>
      {children}
    </body>
  </html>
);

export default RootLayout;
