"use client";
import { MOODS, SONGS } from "@/lib/data";
import { useApp } from "@/lib/store";
import { List, Page } from "@/components/UI";
export default function Beranda() {
  const { mood, setMood, play } = useApp();
  const mix = SONGS.filter((s) => s.mood === mood);
  return (<Page title="Beranda">
    <section className="hero"><small>Mix untukmu</small><h2>{mix.length} lagu untuk suasana {mood.toLowerCase()}</h2>
      <button className="light" onClick={() => mix[0] && play(mix[0], mix)}>▶ Putar mix</button></section>
    <h3>Pilih suasana</h3>
    <div className="chips" role="group" aria-label="Suasana">{MOODS.map((m) => <button key={m} className={"chip" + (m === mood ? " on" : "")} aria-pressed={m === mood} onClick={() => setMood(m)}>{m}</button>)}</div>
    <List items={mix} queue={mix} empty="Belum ada lagu untuk suasana ini." />
  </Page>);
}
