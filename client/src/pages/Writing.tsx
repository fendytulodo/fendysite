import { ArrowUpRight, BookOpen, BookOpenText, FileText, Lightbulb, PenLine, Search, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { PageHeading, SectionLabel, SiteShell } from "@/components/SiteShell";
import { sorted, writingEntries } from "@/lib/siteContent";
import { safeExternalHref } from "@/lib/siteLinks";
import { publishedWritingHub } from "@/lib/commerceCatalog";

const categories = [
  { number: "01", title: "Fiction", description: "Imaginative stories, character-led narratives, and creative genre writing.", icon: BookOpen },
  { number: "02", title: "Nonfiction", description: "Clear, engaging work grounded in real subjects and lived experience.", icon: FileText },
  { number: "03", title: "Research-based writing", description: "Source-led articles and explainers shaped by careful research.", icon: Search },
  { number: "04", title: "Poetry", description: "Concise, expressive language for images, ideas, and emotion.", icon: PenLine },
  { number: "05", title: "Academic & educational", description: "Structured learning and educational content for readers and learners.", icon: BookOpenText },
  { number: "06", title: "Reflective & personal", description: "Personal essays and reflective pieces with an honest point of view.", icon: Sparkles },
  { number: "07", title: "Other genres", description: "Open to adjacent forms and writing tailored to the project brief.", icon: Lightbulb },
];

export default function Writing() {
  const entries = { data: sorted(writingEntries) };
  const publishedHref = safeExternalHref(publishedWritingHub);
  return (
    <SiteShell>
      <section className="page-hero simple-page-hero">
        <div className="page-hero-copy">
          <PageHeading eyebrow="WRITING PORTFOLIO · 02" title={<>Words with<br /><em>purpose.</em></>} description="Articles, editorial contributions, research-based writing, and long-form work." />
          {publishedHref && <a className="pill-link" href={publishedHref} target="_blank" rel="noopener noreferrer">BROWSE PUBLISHED WRITING <ArrowUpRight size={16} /></a>}
          <Link className="text-link writing-inquiry-link" href="/contact">DISCUSS A WRITING PROJECT <ArrowUpRight size={16} /></Link>
        </div>
        <div className="page-hero-art writing-art" aria-hidden="true"><span>W</span><i /></div>
      </section>

      <section className="portfolio-section section-pad">
        <div className="section-heading-row">
          <div><SectionLabel number="01">WRITING GENRES</SectionLabel><h2>Different forms,<br /><em>one practice.</em></h2></div>
          <p>From fiction and poetry to research-led, educational, and personal writing.</p>
        </div>
        {entries.data && entries.data.length > 0 && <div className="published-entry-grid">
          {entries.data.map(entry => {
            const href = safeExternalHref(entry.externalUrl);
            return <article className="published-entry" key={entry.id}><span className="availability">{entry.publication || "SELECTED WRITING"}</span><h3>{entry.title}</h3><p>{entry.summary}</p>{href && <a href={href} target="_blank" rel="noopener noreferrer">READ THE WORK <ArrowUpRight size={15} /></a>}</article>;
          })}
        </div>}
        <div className="writing-category-list">
          {categories.map(({ number, title, description, icon: Icon }) => (
            <article className="writing-category" key={number}>
              <span className="category-number">{number}</span><Icon className="category-icon" size={24} strokeWidth={1.4} />
              <div><h3>{title}</h3><p>{description}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="credits-section section-pad">
        <div><SectionLabel number="02">CREDITS &amp; SAMPLES</SectionLabel><h2>Good work deserves<br /><em>good context.</em></h2></div>
        <div className="credits-panel">
          <div><span>PREVIOUS CLIENTS</span><p>Client names will be listed here when approved for publication.</p></div>
          <div><span>PUBLICATIONS</span><p>Open the published-writing link to view available articles and publication details.</p></div>
          <div><span>WRITING SAMPLES</span><p>Read published work through the writing collection’s link hub.</p>{publishedHref && <a className="text-link" href={publishedHref} target="_blank" rel="noopener noreferrer">VIEW WRITING <ArrowUpRight size={15} /></a>}</div>
        </div>
      </section>

      <section className="contact-band section-pad"><p className="eyebrow">HAVE A BRIEF IN MIND?</p><h2>Let’s find the<br /><em>right words.</em></h2><Link className="pill-link" href="/contact">MAKE AN INQUIRY <ArrowUpRight size={16} /></Link></section>
    </SiteShell>
  );
}
