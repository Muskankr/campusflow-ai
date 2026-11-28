
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "CampusFlow AI | Opportunity Intelligence",
    template: "%s | CampusFlow AI",
  },
  description:
    "Discover opportunities, understand eligibility and prepare smarter applications with explainable AI assistance.",
  applicationName: "CampusFlow AI",
  keywords: [
    "CampusFlow AI",
    "Internships",
    "Student Opportunities",
    "Eligibility Intelligence",
    "AI Career Assistant",
  ],
  authors: [{ name: "CampusFlow AI Team" }],
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}