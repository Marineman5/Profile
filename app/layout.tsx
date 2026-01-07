import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";

export const metadata: Metadata = {
  title: "Marineman",
  description: "個人のオンライン活動を統合的に表示するプロフィールページ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="bg-white text-gray-900">
        <Navigation />
        {children}
      </body>
    </html>
  );
}

