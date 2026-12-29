import { useState } from "react";
import { ArrowUpRight, BookOpen, FolderOpen, ShoppingBag } from "lucide-react";
import { Link } from "wouter";
import { PageHeading, SectionLabel, SiteShell } from "@/components/SiteShell";
import { ebookEntries, sorted } from "@/lib/siteContent";
import { safeExternalHref } from "@/lib/siteLinks";

type CatalogLanguage = "id" | "en";

export default function Ebooks() {
  const [language, setLanguage] = useState<CatalogLanguage>("id");
  const entries = { data: sorted(ebookEntries.filter(entry => entry.language === language)) };
  const currentLanguage = language === "id"
    ? { name: "Bahasa Indonesia", message: "Belum ada judul di folder ini.", note: "FOLDER BAHASA INDONESIA" }
    : { name: "English", message: "There are no titles in this folder yet.", note: "ENGLISH-LANGUAGE FOLDER" };

  return (
    <SiteShell>
      <section className="page-hero simple-page-hero ebook-hero">
        <div className="page-hero-copy">
          <PageHeading eyebrow="EBOOK STORE · 03" title={<>Ideas made<br /><em>readable.</em></>} description="Browse the Nep Kid Production ebook collection in two language folders." />
        </div>
        <div className="page-hero-art book-art" aria-hidden="true"><BookOpen size={92} strokeWidth={0.8} /><span>WORDS<br />TO KEEP</span></div>
      </section>

      <section className="ebook-catalog section-pad">
        <div className="section-heading-row">
          <div><SectionLabel number="01">THE CATALOG</SectionLabel><h2>Choose your<br /><em>reading language.</em></h2></div>
          <p>Select a language folder to browse available titles and open the corresponding product pages.</p>
        </div>
        <div className="language-tabs" role="tablist" aria-label="Ebook language folders">
          <button type="button" role="tab" aria-selected={language === "id"} aria-controls="ebook-folder-panel" id="ebook-tab-id" className={language === "id" ? "active" : ""} onClick={() => setLanguage("id")}><FolderOpen size={15} /> Bahasa Indonesia</button>
          <button type="button" role="tab" aria-selected={language === "en"} aria-controls="ebook-folder-panel" id="ebook-tab-en" className={language === "en" ? "active" : ""} onClick={() => setLanguage("en")}><FolderOpen size={15} /> English</button>
        </div>
        <div className="ebook-results" role="tabpanel" id="ebook-folder-panel" aria-labelledby={language === "id" ? "ebook-tab-id" : "ebook-tab-en"} aria-live="polite">
          {entries.data && entries.data.length > 0 ? <div className="ebook-entry-grid">{entries.data.map(entry => {
            const purchaseHref = safeExternalHref(entry.externalUrl);
            return <article className="ebook-entry" key={entry.id}>
              <div className="catalog-book-icon"><BookOpen size={27} strokeWidth={1.2} /></div>
              <span className="availability">{entry.language === "id" ? "BAHASA INDONESIA" : "ENGLISH"}</span>
              <h3>{entry.title}</h3>
              <p>{entry.summary}</p>
              {purchaseHref ? <a className="pill-link" href={purchaseHref} target="_blank" rel="noopener noreferrer"><ShoppingBag size={15} /> {language === "id" ? "LIHAT HALAMAN PRODUK" : "VIEW PRODUCT PAGE"} <ArrowUpRight size={15} /></a> : <span className="purchase-pending">PRODUCT LINK TO BE ADDED</span>}
            </article>;
          })}</div> : <div className="catalog-empty">
            <div className="catalog-book-icon"><FolderOpen size={32} strokeWidth={1.2} /></div>
            <span className="availability">{currentLanguage.note}</span>
            <h3>{currentLanguage.name}</h3>
            <p>{currentLanguage.message}</p>
          </div>}
        </div>
      </section>

      <section className="delivery-note section-pad"><div><SectionLabel number="02">PURCHASE &amp; DELIVERY</SectionLabel><h2>Shop on the<br /><em>product page.</em></h2></div><div><p>Each button opens its official Nep Kid Production product page. Checkout and digital ebook delivery are handled there; this portfolio does not collect payments or store ebook files.</p><Link className="text-link" href="/contact">Ask about an ebook <ArrowUpRight size={17} /></Link></div></section>
    </SiteShell>
  );
}
