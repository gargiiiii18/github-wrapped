import type { Metadata } from "next";
import { Caveat, Kalam } from "next/font/google";
import "./globals.css";
import { ApiDataContextProvider } from "./contexts/ApiDataContext";

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const kalam = Kalam({
  variable: "--font-kalam",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

export const metadata: Metadata = {
  title: "GitHub Wrapped",
  description: "Your GitHub year in review - hand-drawn style",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${caveat.variable} ${kalam.variable} antialiased`}
      >
        <ApiDataContextProvider>
        {children}
        </ApiDataContextProvider>
      </body>
    </html>
  );
}
