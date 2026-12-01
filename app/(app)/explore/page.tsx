"use client";
import { useState } from "react";
import { GENRES, SONGS } from "@/lib/data";
import { List, Page } from "@/components/UI";
export default function Explore() {
  const [q, setQ] = useState(""); const [genre, setGenre] = useState("Semua");
  const found = SONGS.filter((s) => (genre === "Semua" || s.genre === genre) && (s.title + s.artist).toLowerCase().includes(q.toLowerCase()));
  return (<Page title="Eksplorasi">
    <label htmlFor="q" className="sr">Cari lagu</label>
    <input id="q" className="search" placeholder="Cari judul atau artis" value={q} onChange={(e) => setQ(e.target.value)} />
    <div className="chips">{GENRES.map((g) => <button key={g} className={"chip" + (g === genre ? " on" : "")} aria-pressed={g === genre} onClick={() => setGenre(g)}>{g}</button>)}</div>
    <List items={found} empty={`Tidak ada hasil untuk “${q}”. Coba kata kunci atau genre lain.`} />
  </Page>);
}
