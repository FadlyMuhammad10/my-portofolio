import type { Metadata } from "next";
import { Fira_Code, Radio_Canada_Big, Red_Hat_Text } from "next/font/google";
import { profile } from "@/data/portfolio";
import "./globals.css";

const headingFont = Red_Hat_Text({
  variable: "--font-red-hat",
  subsets: ["latin"],
  display: "swap",
});

const bodyFont = Radio_Canada_Big({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const monoFont = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
  display: "swap",
});

const title = `${profile.name} — ${profile.role}`;
const description = profile.description;

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: profile.name }],
  openGraph: { title, description, type: "website", locale: "en_US" },
  twitter: { card: "summary", title, description },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable} ${monoFont.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
