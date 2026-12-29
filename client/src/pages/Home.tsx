import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Music2, PenTool } from "lucide-react";
import { Link } from "wouter";
import { SiteShell, SectionLabel } from "@/components/SiteShell";

const portrait = "/images/fendy-portrait.png";

const disciplines = [
  { number: "01", title: "Writing", description: "Writing that brings ideas into clear, engaging, and purposeful form.", href: "/writing", Icon: PenTool, note: "ARTICLES · EDITORIAL · LONG-FORM" },
  { number: "02", title: "Ebooks", description: "Ebooks created to shape knowledge and ideas into accessible reading experiences.", href: "/ebooks", Icon: BookOpen, note: "BAHASA INDONESIA · ENGLISH" },
  { number: "03", title: "Music", description: "Music production guided by mood, texture, and creative direction.", href: "/music", Icon: Music2, note: "PRODUCTION · RELEASES · SOUND" },
];

export default function Home() {
  return (
    <SiteShell>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-lines" aria-hidden="true" />
        <div className="hero-orbit" aria-hidden="true" />
        <div className="hero-portrait">
          <img src={portrait} alt="Portrait of Fendy S. Tulodo" fetchPriority="high" />
        </div>
        <div className="hero-copy">
          <p className="hero-index">01 <span>—</span> MALANG, INDONESIA</p>
          <p className="hero-kicker">WORDS, IDEAS & SOUND</p>
          <h1 id="hero-title"><span className="hero-name-first">FENDY</span><span className="hero-name-second">S. TULODO</span></h1>
          <p className="hero-role">FREELANCE WRITER<br />EBOOK CREATOR &amp; MUSIC PRODUCER</p>
          <p className="hero-description">A focused creative practice spanning writing, ebooks, music, and freelance services. Clear ideas, thoughtful expression, and work made with intention.</p>
          <Link href="/writing" className="pill-link">EXPLORE THE WORK <ArrowUpRight aria-hidden="true" size={16} /></Link>
        </div>
        <div className="hero-side-note" aria-hidden="true" />
        <a className="hero-scroll" href="#practice" aria-label="Scroll to creative practice"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
        <div className="hero-dots" aria-hidden="true"><i /><i /><i /><i /><i /></div>
      </section>

      <section className="intro-section section-pad" id="practice">
        <div className="intro-aside"><SectionLabel number="01">THE PRACTICE</SectionLabel><span className="small-note">THREE FORMS.<br />ONE CREATIVE POINT OF VIEW.</span></div>
        <div className="intro-content">
          <h2>Good work begins<br />with <em>a clear idea.</em></h2>
          <p>Fendy S. Tulodo is a Freelance Writer, Ebook Creator, and Music Producer based in Malang, Indonesia, working under Nep Kid Production.</p>
          <Link className="text-link" href="/about">A little about me <ArrowRight size={17} /></Link>
        </div>
      </section>

      <section className="disciplines-section section-pad">
        <div className="section-heading-row">
          <div><SectionLabel number="02">WHAT I DO</SectionLabel><h2>Ideas, in <em>different forms.</em></h2></div>
          <p>Explore the work by discipline. Portfolio details and release links will be added as they are ready.</p>
        </div>
        <div className="discipline-grid">
          {disciplines.map(({ number, title, description, href, Icon, note }) => (
            <Link className="discipline-card" href={href} key={number}>
              <div className="discipline-card-top"><span>{number}</span><Icon size={25} strokeWidth={1.4} /></div>
              <div><span className="card-note">{note}</span><h3>{title}</h3><p>{description}</p></div>
              <span className="card-arrow"><ArrowUpRight size={20} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-services section-pad">
        <div className="service-orb" aria-hidden="true" />
        <SectionLabel number="03">WORK TOGETHER</SectionLabel>
        <div className="home-services-row">
          <h2>Let’s give your<br /><em>next idea a voice.</em></h2>
          <div><p>From a single article to long-form content, project inquiries and quotation requests are welcome.</p><Link className="pill-link pill-link-light" href="/services">VIEW WRITING SERVICES <ArrowUpRight size={16} /></Link></div>
        </div>
      </section>

      <section className="closing-strip">
        <span>FENDY S. TULODO</span><span>WRITER · EBOOK CREATOR · MUSIC PRODUCER</span><Link href="/contact">START A CONVERSATION <ArrowUpRight size={14} /></Link>
      </section>
    </SiteShell>
  );
}
