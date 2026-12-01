"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import { Provider, useApp } from "@/lib/store";
import { art } from "@/components/UI";
const TABS = [
  { h: "/", t: "Beranda", i: "⌂" }, { h: "/explore", t: "Eksplorasi", i: "⌕" }, { h: "/now-playing", t: "Now Playing", i: "▶" },
  { h: "/playlist", t: "Playlist", i: "☰" }, { h: "/curators", t: "Kurator", i: "★" }, { h: "/profile", t: "Profil", i: "☺" },
];
function Frame({ children }: { children: ReactNode }) {
  const a = useApp(); const path = usePathname();
  if (!a.user) return <div className="boot" role="status">Memuat SoundWave…</div>;
  return (
    <div className="app">
      <nav className="nav" aria-label="Navigasi utama">
        <div className="logo side">SoundWave</div>
        {TABS.map(({ h, t, i }) => <Link key={h} href={h} className={"nav-i" + (path === h ? " on" : "")} aria-current={path === h ? "page" : undefined}><span aria-hidden>{i}</span><em>{t}</em></Link>)}
      </nav>
      <main className="main" key={path}>{children}</main>
      {path !== "/now-playing" && (
        <div className="mini"><span className="art" style={art(a.cur)} />
          <Link href="/now-playing" className="meta"><b>{a.cur.title}</b><small>{a.cur.artist}</small></Link>
          <button className="play sm" aria-label={a.playing ? "Jeda" : "Putar"} onClick={() => a.setPlaying(!a.playing)}>{a.playing ? "❚❚" : "▶"}</button></div>)}
      <div className="toast" role="status" aria-live="polite">{a.toast}</div>
    </div>
  );
}
export default function AppLayout({ children }: { children: ReactNode }) { return <Provider><Frame>{children}</Frame></Provider>; }
