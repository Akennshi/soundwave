"use client";
import { fmt } from "@/lib/data";
import { useApp } from "@/lib/store";
import { Page, art } from "@/components/UI";
export default function NowPlaying() {
  const { cur, pos, seek, playing, setPlaying, next, lists, toggle } = useApp();
  return (<Page title="Now Playing"><div className="np-bg" style={{ background: `radial-gradient(circle at 50% 0%, hsl(${cur.hue} 80% 60% / .4), transparent 65%)` }}><section className="np">
    <div className="big-art" style={art(cur)} /><h2>{cur.title}</h2><p>{cur.artist}</p>
    <input type="range" min={0} max={cur.dur} value={Math.min(pos, cur.dur)} onChange={(e) => seek(+e.target.value)} aria-label="Posisi lagu" />
    <div className="time"><small>{fmt(pos)}</small><small>{fmt(cur.dur)}</small></div>
    <div className="ctrl"><button className="icon" aria-label="Sebelumnya" onClick={() => next(-1)}>⏮</button>
      <button className="play" aria-label={playing ? "Jeda" : "Putar"} onClick={() => setPlaying(!playing)}>{playing ? "❚❚" : "▶"}</button>
      <button className="icon" aria-label="Berikutnya" onClick={() => next(1)}>⏭</button></div>
    <div className="ctrl"><button className="chip" onClick={() => toggle("liked", cur.id, "Ditambahkan ke lagu disukai", "Dihapus dari lagu disukai")}>{lists.liked.includes(cur.id) ? "♥ Disukai" : "♡ Sukai"}</button>
      <button className="chip" onClick={() => toggle("saved", cur.id, "Disimpan ke playlist", "Dihapus dari playlist")}>{lists.saved.includes(cur.id) ? "✓ Tersimpan" : "＋ Simpan"}</button></div>
  </section></div></Page>);
}
