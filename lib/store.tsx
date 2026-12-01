"use client";
import { createContext, useContext, useEffect, useRef, useState, ReactNode } from "react";
import { useRouter } from "next/navigation";
import { SONGS, Song } from "@/lib/data";
type Lists = { liked: number[]; saved: number[]; follow: number[]; history: number[] };
function useStore() {
  const router = useRouter();
  const [user, setUser] = useState<string | null | undefined>(undefined);
  const [mood, setMood] = useState("Fokus");
  const [cur, setCur] = useState<Song>(SONGS[0]);
  const [queue, setQueue] = useState<Song[]>(SONGS); // antrean putar: mix mood atau seluruh lagu
  const [playing, setPlaying] = useState(false);
  const [pos, setPos] = useState(0);
  const [lists, setLists] = useState<Lists>({ liked: [], saved: [], follow: [], history: [] });
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState("");
  const [dark, setDark] = useState(false);
  const [cat, setCat] = useState<Record<number, Song>>({});
  const audio = useRef<HTMLAudioElement | null>(null);
  const nextRef = useRef<(d: number) => void>(() => {});
  useEffect(() => {
    try { setUser(localStorage.getItem("sw_user")); const d = localStorage.getItem("sw_data"); if (d) setLists((l) => ({ ...l, ...JSON.parse(d) })); const c = localStorage.getItem("sw_cat"); if (c) setCat(JSON.parse(c)); const th = localStorage.getItem("sw_theme"); setDark(th ? th === "dark" : matchMedia("(prefers-color-scheme: dark)").matches); } catch { setUser(null); }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) try { localStorage.setItem("sw_data", JSON.stringify(lists)); } catch {} }, [lists, ready]);
  useEffect(() => { if (ready) try { localStorage.setItem("sw_cat", JSON.stringify(cat)); } catch {} }, [cat, ready]);
  useEffect(() => { document.documentElement.dataset.theme = dark ? "dark" : "light"; if (ready) try { localStorage.setItem("sw_theme", dark ? "dark" : "light"); } catch {} }, [dark, ready]);
  useEffect(() => { if (user === null) router.replace("/login"); }, [user, router]);
  useEffect(() => {
    if (!playing || cur.src) return;
    const t = setInterval(() => setPos((p) => p + 1), 1000);
    return () => clearInterval(t);
  }, [playing, cur]);
  useEffect(() => { if (!cur.src && pos >= cur.dur) next(1); }); // eslint-disable-line
  nextRef.current = next;
  useEffect(() => {
    const a = new Audio(); audio.current = a;
    a.ontimeupdate = () => setPos(Math.floor(a.currentTime));
    a.onended = () => nextRef.current(1);
    a.onerror = () => { setPlaying(false); say("Lagu gagal dimuat"); };
    return () => { a.pause(); };
  }, []); // eslint-disable-line
  useEffect(() => {
    const a = audio.current; if (!a) return;
    if (!cur.src) { a.pause(); return; }
    if (a.dataset.s !== cur.src) { a.dataset.s = cur.src; a.src = cur.src; }
    if (playing) a.play().catch(() => setPlaying(false)); else a.pause();
  }, [cur, playing]);
  const say = (m: string) => { setToast(m); setTimeout(() => setToast(""), 2200); };
  function remember(s: Song) { setCat((c) => (c[s.id] ? c : { ...c, [s.id]: s })); }
  function seek(n: number) { setPos(n); if (audio.current && cur.src) audio.current.currentTime = n; }
  const songOf = (id: number) => cat[id] ?? SONGS.find((s) => s.id === id);
  function play(s: Song, q?: Song[]) { remember(s); setQueue(q ?? SONGS); setCur(s); setPos(0); setPlaying(true); setLists((l) => ({ ...l, history: [s.id, ...l.history.filter((x) => x !== s.id)].slice(0, 10) })); }
  function next(d: number) { const i = queue.findIndex((s) => s.id === cur.id); const j = i < 0 ? 0 : (i + d + queue.length) % queue.length; play(queue[j], queue); }
  function toggle(k: keyof Lists, id: number, ok: string, no: string) {
    const has = lists[k].includes(id);
    setLists({ ...lists, [k]: has ? lists[k].filter((x) => x !== id) : [...lists[k], id] });
    say(has ? no : ok);
  }
  function logout() { try { localStorage.removeItem("sw_user"); } catch {} setUser(null); }
  return { seek, songOf, remember, dark, setDark, user, mood, setMood, cur, playing, setPlaying, pos, setPos, lists, toast, play, next, toggle, logout };
}
const Ctx = createContext<ReturnType<typeof useStore> | null>(null);
export function Provider({ children }: { children: ReactNode }) { return <Ctx.Provider value={useStore()}>{children}</Ctx.Provider>; }
export const useApp = () => { const c = useContext(Ctx); if (!c) throw new Error("Provider hilang"); return c; };
