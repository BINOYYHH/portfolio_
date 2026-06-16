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
  title: "Binoy K P | Computer Science Engineer, Developer & Multimedia Creator",
  description: "Official portfolio of Binoy K P. Computer Science Engineering student at GEC Sreekrishnapuram. Specialized in software development, Flutter app development, UI/UX design, and premium video editing/multimedia creation.",
  keywords: ["Binoy K P", "GEC Sreekrishnapuram", "Computer Science Engineer", "Developer", "Multimedia Creator", "Video Editor Palakkad", "Flutter Developer Kerala"],
  authors: [{ name: "Binoy K P", url: "mailto:binoyvelayudh@gmail.com" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-black text-white selection:bg-white selection:text-black">
        {children}
      </body>
    </html>
  );
}
