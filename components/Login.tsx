"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
type Mode = "login" | "register" | "forgot";
const T = { login: ["Masuk ke akunmu", "Masuk"], register: ["Buat akun baru", "Daftar"], forgot: ["Lupa kata sandi", "Kirim tautan reset"] };
export default function Auth({ mode }: { mode: Mode }) {
  const router = useRouter();
  const [f, setF] = useState({ name: "", email: "", pass: "", pass2: "" });
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [show, setShow] = useState(false); const [busy, setBusy] = useState(false); const [sent, setSent] = useState(false);
  useEffect(() => { try { if (localStorage.getItem("sw_user")) router.replace("/"); } catch {} }, [router]);
  function submit(ev: React.FormEvent) {
    ev.preventDefault();
    const e: Record<string, string> = {};
    if (mode === "register" && f.name.trim().length < 2) e.name = "Nama minimal 2 karakter";
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Masukkan email yang valid, contoh: nama@email.com";
    if (mode !== "forgot" && f.pass.length < 6) e.pass = "Kata sandi minimal 6 karakter";
    if (mode === "register" && f.pass2 !== f.pass) e.pass2 = "Konfirmasi kata sandi tidak sama";
    setErrs(e);
    const first = Object.keys(e)[0];
    if (first) return document.getElementById(first)?.focus();
    setBusy(true);
    setTimeout(() => {
      if (mode === "forgot") { setBusy(false); setSent(true); return; }
      try { localStorage.setItem("sw_user", mode === "register" ? f.name.trim() : f.email); } catch {}
      router.replace("/");
    }, 800);
  }
  const field = (id: "name" | "email" | "pass" | "pass2", label: string, type: string, auto: string) => (
    <>
      <label htmlFor={id}>{label}</label>
      <div className="pw">
        <input id={id} type={type === "password" && show ? "text" : type} autoComplete={auto} value={f[id]} onChange={(e) => setF({ ...f, [id]: e.target.value })}
          aria-invalid={!!errs[id]} aria-describedby={errs[id] ? `e-${id}` : undefined} />
        {id === "pass" && <button type="button" className="ghost" onClick={() => setShow(!show)} aria-pressed={show}>{show ? "Sembunyikan" : "Lihat"}</button>}
      </div>
      {errs[id] && <p id={`e-${id}`} className="err" role="alert">{errs[id]}</p>}
    </>
  );
  return (
    <main className="login">
      <section className="login-hero" aria-hidden="true">
        <div className="eq">{Array.from({ length: 14 }).map((_, i) => <span key={i} style={{ animationDelay: `${i * 0.11}s` }} />)}</div>
        <h2>Musik baru, tanpa rekomendasi yang itu-itu saja.</h2>
        <p>Mix sesuai suasana hati dan pilihan kurator komunitas.</p>
      </section>
      <form className="login-card" onSubmit={submit} noValidate>
        <div className="logo">SoundWave</div>
        <h1>{T[mode][0]}</h1>
        {mode === "register" && field("name", "Nama", "text", "name")}
        {field("email", "Email", "email", "email")}
        {mode !== "forgot" && field("pass", "Kata sandi", "password", mode === "login" ? "current-password" : "new-password")}
        {mode === "register" && field("pass2", "Konfirmasi kata sandi", "password", "new-password")}
        {sent && <p className="ok" role="status">Tautan reset dikirim ke {f.email} (simulasi demo).</p>}
        <button className="primary" disabled={busy}>{busy ? "Memproses…" : T[mode][1]}</button>
        <div className="links">
          {mode === "login" && <><Link href="/register">Belum punya akun? Daftar</Link><Link href="/forgot">Lupa kata sandi?</Link></>}
          {mode === "register" && <Link href="/login">Sudah punya akun? Masuk</Link>}
          {mode === "forgot" && <Link href="/login">Kembali ke Masuk</Link>}
        </div>
        {mode === "login" && <p className="hint">Demo: email valid apa saja dan sandi minimal 6 karakter.</p>}
      </form>
    </main>
  );
}
