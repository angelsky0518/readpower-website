import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "讀力閱讀｜國小閱讀素養",
  description: "用古今中外的經典故事，訓練孩子的六大閱讀核心能力。",
  metadataBase: new URL("https://www.readpower.tw"),
  openGraph: { siteName: "讀力閱讀", locale: "zh_TW", type: "website", images: ["/images/share-home.jpg"] },
  icons: { icon: "/images/logo.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant-TW">
      <body>{children}</body>
    </html>
  );
}
