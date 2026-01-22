import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "佈局 2026！AI x MarTech — 讓 AI 為行銷人賦能 | 活動回顧",
  description: "2026年1月21日，給行銷人的AI小聚年度盛會。探討AI為品牌行銷帶來的機會，以及AI Agent如何改變世界。匯集電通Dentsu、SparkLabs、肖準行銷、MomentX、FansNetwork等產業專家分享。",
  keywords: ["AI", "MarTech", "行銷", "AI Agent", "品牌行銷", "數位行銷", "人工智慧", "行銷科技"],
  authors: [{ name: "給行銷人的AI小聚" }],
  openGraph: {
    title: "佈局 2026！AI x MarTech — 讓 AI 為行銷人賦能",
    description: "給行銷人的AI小聚年度盛會活動回顧。探討AI時代下行銷人的機會與挑戰。",
    type: "website",
    locale: "zh_TW",
  },
  twitter: {
    card: "summary_large_image",
    title: "佈局 2026！AI x MarTech — 讓 AI 為行銷人賦能",
    description: "給行銷人的AI小聚年度盛會活動回顧",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@300;400;500;700&family=Noto+Serif+TC:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
