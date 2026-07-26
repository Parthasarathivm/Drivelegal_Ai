import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DriveLegal AI - AI-Powered Road Safety Assistant",
  description: "Your intelligent companion for understanding Indian traffic laws, fines, and road safety regulations powered by AI",
  keywords: "traffic laws, road safety, India, AI assistant, traffic fines, driving rules",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
