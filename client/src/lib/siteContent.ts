import { initialEbookCatalog } from "./commerceCatalog";

/**
 * Konten web statis. Dulu disimpan di database Manus; sekarang ditulis langsung di sini.
 * Untuk menambah entri: tambahkan objek baru ke daftar yang sesuai, lalu urutkan dengan sortOrder.
 */
export type ContentEntry = {
  id: number;
  language: "id" | "en" | "none";
  title: string;
  summary: string;
  publication?: string | null;
  externalUrl?: string | null;
  mediaUrl?: string | null;
  sortOrder: number;
};

export const ebookEntries: ContentEntry[] = initialEbookCatalog.map((item, index) => ({ id: index + 1, ...item }));

/** Tulisan pilihan (kosong = hanya daftar genre yang tampil). */
export const writingEntries: ContentEntry[] = [];

/** Rilis musik (kosong = kartu Linktree musik yang tampil). */
export const musicEntries: ContentEntry[] = [];

/** Layanan tambahan (kosong = 5 layanan bawaan yang tampil). */
export const serviceEntries: ContentEntry[] = [];

export function sorted(entries: ContentEntry[]): ContentEntry[] {
  return [...entries].sort((a, b) => a.sortOrder - b.sortOrder);
}
