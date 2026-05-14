import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dersime Etkinlik Bul",
  description: "İlkokul öğretmenleri için yapay zekâ destekli mini etkinlik üretici.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>
        {children}
      </body>
    </html>
  );
}
