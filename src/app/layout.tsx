import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "aswanstudio | Muhamad Rizky Syahferi Aswan · Senior Android Developer",
  description:
    "aswanstudio by Muhamad Rizky Syahferi Aswan. Senior Android Developer with 8 years of experience shipping scalable native Android (Kotlin), Flutter apps, and interactive web games.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${dmSans.variable} ${jetbrainsMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-studio-bg text-studio-ink font-sans selection:bg-studio-green/25 selection:text-white">
        {children}
      </body>
    </html>
  );
}
