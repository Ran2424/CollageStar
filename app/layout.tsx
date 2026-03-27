import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Collage Web App",
  description: "Desktop-first editable collage editor with template-driven auto layout."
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
