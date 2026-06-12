import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PAPAXIA 宠物洗护店",
  description: "PAPAXIA 宠物洗护提供温柔洗护、造型修剪、皮毛养护和预约到店服务。"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
