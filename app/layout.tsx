import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "SoundWave", description: "Temukan musik baru lewat mix kontekstual." };
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#DB2777" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="id"><body>{children}</body></html>);
}
