import type { Metadata } from "next";
import { Inter, DM_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import MusicPlayer from "@/components/MusicPlayer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-dmmono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "GitHub Wrapped",
  description: "Your GitHub year in review",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${dmMono.variable} antialiased`}>
        <Toaster position="top-center" />
        {children}
        <MusicPlayer />
      </body>
    </html>
  );
}
