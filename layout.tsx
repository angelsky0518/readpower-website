import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "讀力閱讀 | ReadPower",
  description: "讀力閱讀 - 培養孩子獨立思考與閱讀能力的溫暖空間",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-TW">
      <body className="min-h-screen bg-cream-50 text-gray-800">
        {children}
      </body>
    </html>
  );
}
