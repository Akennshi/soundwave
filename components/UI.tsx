"use client";
import { ReactNode, useEffect, useState } from "react";
import { Song, fmt } from "@/lib/data";
import { useApp } from "@/lib/store";
export const art = (s: Song) => (s.cover ? { backgroundImage: `url(${s.cover})`, backgroundSize: "cover", backgroundPosition: "center" } : cover(s.hue));
export const cover = (h: number) => ({ background: `linear-gradient(135deg, hsl(${h} 75% 55%), hsl(${h - 40} 70% 35%))` });

/* Simulasi fetch: error jika offline, atau saat URL memakai ?error=1 (percobaan pertama) */
function useLoad() {
  const [s, setS] = useState<"loading" | "error" | "ok">("loading"); const [n, setN] = useState(0);
  useEffect(() => {
    setS("loading");
    const t = setTimeout(() => setS(!navigator.onLine || (n === 0 && location.search.includes("error=1")) ? "error" : "ok"), 600);
    return () => clearTimeout(t);
  }, [n]);
  return { s, retry: () => setN(n + 1) };
}
export function Page({ title, children }: { title: string; children: ReactNode }) {
  const { s, retry } = useLoad();
  return (<>
    <header><h1>{title}</h1></header>
    {s === "loading" ? <div className="skel" role="status" aria-label="Memuat">{[1, 2, 3, 4].map((n) => <div key={n} />)}</div>
      : s === "error" ? <div className="errbox" role="alert"><b>Gagal memuat data</b><p>Periksa koneksi internetmu, lalu coba lagi.</p><button className="primary" onClick={retry}>Coba lagi</button></div>
      : children}
  </>);
}
export function Row({ s, queue }: { s: Song; queue?: Song[] }) {
  const { cur, play, lists, toggle, playing, remember } = useApp();
  const liked = lists.liked.includes(s.id), saved = lists.saved.includes(s.id);
  return (
    <li className={"row" + (s.id === cur.id ? " on" : "")}>
      <button className="row-main" onClick={() => play(s, queue)} aria-label={`Putar ${s.title} oleh ${s.artist}`}>
        <span className="art" style={art(s)} /><span className="meta"><b>{s.title}</b><small>{s.artist} · {s.genre}</small></span>{s.id === cur.id && playing && <span className="bars" aria-hidden="true"><i /><i /><i /></span>}<small className="dur">{fmt(s.dur)}</small>
      </button>
      <button className={"icon" + (liked ? " act" : "")} aria-pressed={liked} aria-label="Sukai" onClick={() => { remember(s); toggle("liked", s.id, "Ditambahkan ke lagu disukai", "Dihapus dari lagu disukai"); }}>♥</button>
      <button className={"icon" + (saved ? " act" : "")} aria-pressed={saved} aria-label="Simpan ke playlist" onClick={() => { remember(s); toggle("saved", s.id, "Disimpan ke playlist", "Dihapus dari playlist"); }}>＋</button>
    </li>
  );
}
export function List({ items, empty, queue }: { items: Song[]; empty: string; queue?: Song[] }) {
  return items.length ? <ul className="list">{items.map((s) => <Row key={s.id} s={s} queue={queue} />)}</ul> : <div className="empty"><p>{empty}</p></div>;
}
