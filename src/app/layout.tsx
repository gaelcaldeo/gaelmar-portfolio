
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://YOUR-VERCEL-DOMAIN.vercel.app"),
  title: {
    default: "Gaelmar Caldeo | Full Stack Web Developer",
    template: "%s | Gaelmar Caldeo",
  },
  description:
    "Portfolio of Gaelmar Caldeo, a Junior Full Stack Web Developer specializing in Next.js, React, TypeScript, and Supabase.",
  keywords: [
    "Gaelmar Caldeo",
    "Full Stack Developer",
    "Junior Web Developer",
    "Next.js",
    "React",
    "TypeScript",
    "Supabase",
  ],
  authors: [{ name: "Gaelmar Caldeo" }],
  openGraph: {
    title: "Gaelmar Caldeo | Full Stack Web Developer",
    description:
      "Explore my projects, technical skills, and experience in web development.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
