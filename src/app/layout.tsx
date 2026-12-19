// Tüm sayfaların ortak iskeleti: kenar çubuğu, üst menü ve içerik alanı.
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { connection } from "next/server";
import { NavBar } from "@/components/NavBar";
import { Sidebar } from "@/components/Sidebar";
import { listEvents } from "@/lib/services";
import "./globals.css";

export const metadata: Metadata = {
  title: "Etkinlik Kayıt",
  description: "Etkinlik oluşturma, katılımcı kaydı ve check-in uygulaması",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e9e9ee" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

// Sayfa çizilmeden önce çalışır; kayıtlı mod seçimi varsa uygular ki
// yanlış renkler bir an bile görünmesin.
const restoreTheme = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  await connection(); // kenar çubuğu her istekte güncel etkinliklerle üretilsin
  const events = listEvents();

  return (
    <html lang="tr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
      </head>
      <body>
        <div className="app">
          <Sidebar events={events} />
          <div className="app-content">
            <NavBar />
            <main>{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
