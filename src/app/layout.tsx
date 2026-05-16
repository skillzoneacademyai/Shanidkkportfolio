import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Muhammed Shanid KK — Primary School Educator",
  description:
    "Award-winning portfolio of Muhammed Shanid KK, a dedicated primary school educator transforming young minds through innovation, AI-supported teaching, and activity-based learning.",
  keywords: [
    "Muhammed Shanid KK",
    "Primary School Educator",
    "KTET",
    "D.El.Ed",
    "AI Teaching",
    "Kerala Teacher",
    "Elementary Education",
  ],
  authors: [{ name: "Muhammed Shanid KK" }],
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🎓</text></svg>",
  },
  openGraph: {
    title: "Muhammed Shanid KK — Primary School Educator",
    description:
      "Transforming Young Minds Through Innovation — A cinematic portfolio showcasing modern educational practices.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
        style={{ cursor: 'default' }}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
