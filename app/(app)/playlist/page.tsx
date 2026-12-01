"use client";
import { useState } from "react";
import { Song } from "@/lib/data";
import { useApp } from "@/lib/store";
import { List, Page } from "@/components/UI";
const TABS = [
  ["saved", "Tersimpan", "Playlist masih kosong. Tekan ＋ pada lagu untuk menyimpannya."],
  ["liked", "Disukai", "Belum ada lagu yang disukai. Tekan ♥ pada lagu."],
  ["history", "Riwayat", "Belum ada riwayat. Putar sebuah lagu untuk memulai."],
] as const;
export default function Playlist() {
  const { lists, songOf } = useApp(); const [k, setK] = useState<"saved" | "liked" | "history">("saved");
  const ids = lists[k];
  const items = ids.map(songOf).filter((s): s is Song => !!s);
  return (<Page title="Playlist">
    <div className="chips" role="group" aria-label="Daftar">{TABS.map(([key, label]) => <button key={key} className={"chip" + (k === key ? " on" : "")} aria-pressed={k === key} onClick={() => setK(key)}>{label}</button>)}</div>
    <List items={items} empty={TABS.find((t) => t[0] === k)![2]} />
  </Page>);
}
