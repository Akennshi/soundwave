"use client";
import { CURATORS } from "@/lib/data";
import { useApp } from "@/lib/store";
import { Page, cover } from "@/components/UI";
export default function Curators() {
  const { lists, toggle } = useApp();
  return (<Page title="Kurator"><div className="grid">{CURATORS.map((c) => { const f = lists.follow.includes(c.id); return (
    <article key={c.id} className="card"><span className="art lg" style={cover(c.hue)} /><h3>{c.name}</h3><p>{c.bio}</p>
      <button className={f ? "ghost" : "primary"} aria-pressed={f} onClick={() => toggle("follow", c.id, `Kamu mengikuti ${c.name}`, `Berhenti mengikuti ${c.name}`)}>{f ? "Mengikuti" : "Ikuti"}</button></article>); })}</div></Page>);
}
