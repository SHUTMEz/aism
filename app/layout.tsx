import type { Metadata } from "next";
import { Noto_Sans_Thai } from "next/font/google";
import "./globals.css";

const notoSansThai = Noto_Sans_Thai({
  variable: "--font-noto-sans-thai",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "ASIM | Admin stock and income manager",
  description: "Admin stock and income manager",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${notoSansThai.className}`}
    >
      <body>{children}</body>
    </html>
  );
}
