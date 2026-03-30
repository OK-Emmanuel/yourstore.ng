import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "yourstore.ng - Manage Your Online Store",
  description: "Lightweight store management for Nigerian WhatsApp and Instagram vendors",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
