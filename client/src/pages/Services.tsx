import { ArrowRight, ArrowUpRight, FileText, Newspaper, Search, PenLine, BookOpenText } from "lucide-react";
import { Link } from "wouter";
import { PageHeading, SectionLabel, SiteShell } from "@/components/SiteShell";
import { serviceEntries, sorted } from "@/lib/siteContent";

const services = [
  { number: "01", title: "Article writing", copy: "Clear, well-structured articles shaped around your subject, audience, and brief.", Icon: FileText },
  { number: "02", title: "Blog writing", copy: "Useful, readable blog content that gives your ideas a consistent voice.", Icon: Newspaper },
  { number: "03", title: "Editorial writing", copy: "Editorial support for thoughtful stories, features, and publication-ready copy.", Icon: PenLine },
  { number: "04", title: "Research-based writing", copy: "Research-led writing with careful attention to evidence and context.", Icon: Search },
  { number: "05", title: "Long-form content", copy: "Longer pieces developed with a clear structure and room for depth.", Icon: BookOpenText },
];

export default function Services() {
  const managedServices = { data: sorted(serviceEntries) };
  return (
    <SiteShell>
      <section className="page-hero simple-page-hero services-hero">
        <div className="page-hero-copy">
          <PageHeading eyebrow="WRITING SERVICES · 05" title={<>Give your<br />ideas <em>form.</em></>} description="Writing support for stories, articles, and long-form content." />
          <Link className="pill-link" href="/contact">REQUEST A QUOTATION <ArrowUpRight size={16} /></Link>
        </div>
        <div className="page-hero-art service-art" aria-hidden="true"><span>01<br /><i>→</i><br />05</span></div>
      </section>

      <section className="services-list-section section-pad">
        <div className="section-heading-row"><div><SectionLabel number="01">AVAILABLE SERVICES</SectionLabel><h2>Start with<br /><em>the brief.</em></h2></div><p>Share the project, audience, scope, and timing. A quotation can follow once the requirements are clear.</p></div>
        <div className="services-list">
          {managedServices.data && managedServices.data.length > 0
            ? managedServices.data.map((entry, index) => <article className="service-row" key={entry.id}><span>{String(index + 1).padStart(2, "0")}</span><FileText size={23} strokeWidth={1.35} /><div><h3>{entry.title}</h3><p>{entry.summary}</p></div><Link aria-label={`Ask about ${entry.title}`} href="/contact"><ArrowRight size={19} /></Link></article>)
            : services.map(({ number, title, copy, Icon }) => <article className="service-row" key={number}><span>{number}</span><Icon size={23} strokeWidth={1.35} /><div><h3>{title}</h3><p>{copy}</p></div><Link aria-label={`Ask about ${title}`} href="/contact"><ArrowRight size={19} /></Link></article>)}
        </div>
      </section>

      <section className="quotation-panel section-pad"><div><SectionLabel number="02">PROJECT INQUIRY</SectionLabel><h2>Bring the outline.<br /><em>We’ll shape the rest.</em></h2></div><div><p>Include the kind of writing you need, approximate length, audience, deadline, and any references. This helps make the first conversation more useful.</p><Link className="pill-link" href="/contact">SEND A PROJECT INQUIRY <ArrowUpRight size={16} /></Link></div></section>
    </SiteShell>
  );
}
