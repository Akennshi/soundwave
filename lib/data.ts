export type Song = { id: number; title: string; artist: string; genre: string; mood: string; dur: number; hue: number; src?: string; cover?: string };
export type Curator = { id: number; name: string; bio: string; hue: number };
export const MOODS = ["Fokus", "Santai", "Semangat", "Galau"];
export const GENRES = ["Semua", "Indie", "Pop", "Lo-fi", "Jazz", "Elektronik"];
export const SONGS: Song[] = [
  { id: 1, title: "Hujan di Kota Tua", artist: "Senja Kala", genre: "Indie", mood: "Galau", dur: 214, hue: 330 },
  { id: 2, title: "Kopi Pagi", artist: "Rumah Biru", genre: "Lo-fi", mood: "Fokus", dur: 187, hue: 280 },
  { id: 3, title: "Lari ke Tepi", artist: "Nadir", genre: "Elektronik", mood: "Semangat", dur: 203, hue: 310 },
  { id: 4, title: "Teras Sore", artist: "Mina & Kawan", genre: "Jazz", mood: "Santai", dur: 242, hue: 340 },
  { id: 5, title: "Lampu Jalan", artist: "Kala Senja", genre: "Pop", mood: "Semangat", dur: 195, hue: 300 },
  { id: 6, title: "Tinta Malam", artist: "Rumah Biru", genre: "Lo-fi", mood: "Fokus", dur: 168, hue: 270 },
  { id: 7, title: "Ombak Kecil", artist: "Laut Tenang", genre: "Indie", mood: "Santai", dur: 226, hue: 320 },
  { id: 8, title: "Denyut", artist: "Nadir", genre: "Elektronik", mood: "Semangat", dur: 210, hue: 290 },
  { id: 9, title: "Surat Tak Terkirim", artist: "Senja Kala", genre: "Pop", mood: "Galau", dur: 231, hue: 345 },
  { id: 10, title: "Meja Belajar", artist: "Mina & Kawan", genre: "Jazz", mood: "Fokus", dur: 199, hue: 260 },
];
export const CURATORS: Curator[] = [
  { id: 1, name: "Dinda Pratiwi", bio: "Indie lokal untuk hari yang pelan.", hue: 330 },
  { id: 2, name: "Raka Mahendra", bio: "Lo-fi dan jazz untuk belajar.", hue: 280 },
  { id: 3, name: "Sekar Ayu", bio: "Elektronik penambah semangat.", hue: 305 },
  { id: 4, name: "Bima Aditya", bio: "Pop 2000-an yang dilupakan.", hue: 350 },
];
export const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

