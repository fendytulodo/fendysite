export const publishedWritingHub = "https://linktr.ee/fendytulodo";
export const releasedMusicHub = "https://linktr.ee/fendysatria_";

export type EbookCatalogItem = {
  language: "id" | "en";
  title: string;
  summary: string;
  publication: "Nep Kid Production";
  externalUrl: string;
  sortOrder: number;
};

/** Product titles are formatted from the owner-supplied OrderHero URL slugs; URLs are preserved exactly. */
export const initialEbookCatalog: EbookCatalogItem[] = [
  {
    language: "id",
    title: "Rahasia Dapur Penulis Horor Profesional",
    summary: "Tersedia di halaman produk Nep Kid Production.",
    publication: "Nep Kid Production",
    externalUrl: "https://nepkid-production.orderhero.id/page/nep-kid-production-rahasiadapurpenulishororprofesional",
    sortOrder: 1,
  },
  {
    language: "id",
    title: "Anak Serba Instan",
    summary: "Tersedia di halaman produk Nep Kid Production.",
    publication: "Nep Kid Production",
    externalUrl: "https://nepkid-production.orderhero.id/page/anak-serba-instan",
    sortOrder: 2,
  },
  {
    language: "id",
    title: "Rencana Keluar Diam-Diam",
    summary: "Tersedia di halaman produk Nep Kid Production.",
    publication: "Nep Kid Production",
    externalUrl: "https://nepkid-production.orderhero.id/page/rencana-keluar-diam-diam",
    sortOrder: 3,
  },
  {
    language: "id",
    title: "TikTok Creator Indonesia",
    summary: "Tersedia di halaman produk Nep Kid Production.",
    publication: "Nep Kid Production",
    externalUrl: "https://nepkid-production.orderhero.id/page/tiktok-creator-indonesia",
    sortOrder: 4,
  },
  {
    language: "id",
    title: "Deadlines to Doorsteps: Panduan Mengelola Submission dan Penolakan Editor Global",
    summary: "Tersedia di halaman produk Nep Kid Production.",
    publication: "Nep Kid Production",
    externalUrl: "https://nepkid-production.orderhero.id/page/deadlines-doorsteps-panduan-mengelola-submission-dan-penolakan-editor-global",
    sortOrder: 5,
  },
  {
    language: "en",
    title: "Write Your Own Romance: Turn Personal Experience Into Authentic Short Romance Fiction",
    summary: "Available on the Nep Kid Production product page.",
    publication: "Nep Kid Production",
    externalUrl: "https://nepkidproduction.orderhero.id/page/write-your-own-romance-turn-personal-experience-into-authentic-short-romance-fiction",
    sortOrder: 1,
  },
  {
    language: "en",
    title: "The Impossible Language: A Practical Guide to Science Fiction Communication",
    summary: "Available on the Nep Kid Production product page.",
    publication: "Nep Kid Production",
    externalUrl: "https://nepkidproduction.orderhero.id/page/the-impossible-language-a-practical-guide-to-science-fiction-communication",
    sortOrder: 2,
  },
  {
    language: "en",
    title: "Glimmer in Darkness: A Practical Guide to Writing Emotionally Resonant Horror",
    summary: "Available on the Nep Kid Production product page.",
    publication: "Nep Kid Production",
    externalUrl: "https://nepkidproduction.orderhero.id/page/glimmer-in-darkness-a-practical-guide-to-writing-emotionally-resonant-horror",
    sortOrder: 3,
  },
  {
    language: "en",
    title: "The Niche Specialist: A Practical Guide for Freelance Writers",
    summary: "Available on the Nep Kid Production product page.",
    publication: "Nep Kid Production",
    externalUrl: "https://nepkidproduction.orderhero.id/page/the-niche-specialist-a-practical-guide-for-freelance-writers",
    sortOrder: 4,
  },
  {
    language: "en",
    title: "Global Pathway, Local Strategy: A Multi-Regional Publishing Submission Guide for Freelance Writers",
    summary: "Available on the Nep Kid Production product page.",
    publication: "Nep Kid Production",
    externalUrl: "https://nepkidproduction.orderhero.id/page/global-pathway-local-strategy-a-multi-regional-publishing-submission-guide-for-freelance-writers",
    sortOrder: 5,
  },
  {
    language: "en",
    title: "Detective AI",
    summary: "A practical guide to looking closer at videos, images, and familiar-sounding voices.",
    publication: "Nep Kid Production",
    externalUrl: "https://bb6342d9.ht-ml.app/",
    sortOrder: 6,
  },
];
