import type { Metadata, Viewport } from "next";
import "./globals.css";
import { BrandIntroReveal } from "@/components/BrandIntroReveal";

export const metadata: Metadata = {
  title: "My School ID — Agenda Harian & Presensi Mengajar Guru",
  description: "Web App My School ID: Jurnal Harian Guru, Presensi Siswa, dan Manajemen Jadwal Multi-Lembaga",
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico" },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0d9488",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans bg-slate-50 text-slate-900">
        <BrandIntroReveal />
        {children}
      </body>
    </html>
  );
}
