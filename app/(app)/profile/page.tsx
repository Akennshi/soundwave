"use client";
import { useApp } from "@/lib/store";
import { Page, cover } from "@/components/UI";
export default function Profile() {
  const { user, lists, logout, dark, setDark } = useApp();
  return (<Page title="Profil"><section className="card prof"><span className="art lg" style={cover(330)} /><h2>{user}</h2>
    <div className="stats"><div><b>{lists.liked.length}</b><small>Disukai</small></div><div><b>{lists.saved.length}</b><small>Playlist</small></div><div><b>{lists.follow.length}</b><small>Kurator</small></div></div>
    <button className="ghost" aria-pressed={dark} onClick={() => setDark(!dark)}>{dark ? "☀ Mode terang" : "☾ Mode gelap"}</button>
    <button className="ghost" onClick={logout}>Keluar</button></section></Page>);
}
