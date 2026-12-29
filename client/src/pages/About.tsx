import { ArrowUpRight, MapPin, PenTool, BookOpen, Music2 } from "lucide-react";
import { Link } from "wouter";
import { PageHeading, SectionLabel, SiteShell } from "@/components/SiteShell";

const portrait = "/images/fendy-portrait.png";

export default function About() {
  return (
    <SiteShell>
      <section className="page-hero about-hero">
        <div className="page-hero-copy">
          <PageHeading eyebrow="ABOUT ME · 01" title={<>A practice built<br />around <em>ideas.</em></>} description="Fendy S. Tulodo is a freelance creative working across words, ebooks, and music." />
          <div className="location-chip"><MapPin size={15} /> MALANG, INDONESIA</div>
        </div>
        <div className="about-photo"><div className="about-photo-orbit" /><img src={portrait} alt="Fendy S. Tulodo, based in Malang, Indonesia" loading="lazy" /></div>
        <span className="page-hero-mark">NEP KID<br />PRODUCTION</span>
      </section>

      <section className="about-statement section-pad">
        <div><SectionLabel number="01">THE INTRODUCTION</SectionLabel></div>
        <div className="about-statement-copy">
          <h2>One name. Three<br />creative <em>disciplines.</em></h2>
          <p>Based in Malang, Indonesia, Fendy works as a Freelance Writer, Ebook Creator, and Music Producer under Nep Kid Production. This is a home for those practices—a place to explore the writing, discover the ebooks, and listen for the music as each project becomes available.</p>
          <p>Personal history, selected credits, and publication details can be added here when they are ready to share.</p>
        </div>
      </section>

      <section className="about-disciplines section-pad">
        <SectionLabel number="02">THREE WAYS OF MAKING</SectionLabel>
        <div className="about-discipline-list">
          <div><span>01</span><PenTool /><h3>Writing</h3><p>Article, editorial, research-based, and long-form writing.</p></div>
          <div><span>02</span><BookOpen /><h3>Ebooks</h3><p>Ideas developed into Indonesian- and English-language reading experiences.</p></div>
          <div><span>03</span><Music2 /><h3>Music</h3><p>Production and releases, with genres and listening links to be added.</p></div>
        </div>
      </section>

      <section className="about-note section-pad"><p className="eyebrow">A NOTE ON THIS PORTFOLIO</p><h2>Details will arrive<br />with the <em>work.</em></h2><p>Selected projects and professional links are being organized for this site. Where information is not yet available, it is marked clearly rather than filled with invented credits.</p><Link className="text-link" href="/contact">Get in touch <ArrowUpRight size={17} /></Link></section>
    </SiteShell>
  );
}
