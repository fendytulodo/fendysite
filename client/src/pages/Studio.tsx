import { ArrowUpRight, Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import { Link } from "wouter";
import { PageHeading, SectionLabel, SiteShell } from "@/components/SiteShell";

const businessEmail = "nepkidproduction@gmail.com";
const instagramUrl = "https://www.instagram.com/nepkidproduction/";
const whatsappUrl = "https://wa.me/6282230087311";

export default function BusinessInfo() {
  return (
    <SiteShell>
      <section className="page-hero business-hero">
        <div className="page-hero-copy">
          <PageHeading
            eyebrow="NEP KID PRODUCTION · BUSINESS INFORMATION"
            title={<>Nep Kid<br /><em>Production.</em></>}
            description="A creative business based in Singosari, Malang, East Java."
          />
        </div>
        <div className="page-hero-art business-hero-art" aria-hidden="true"><span>NK</span><i /></div>
      </section>

      <section className="business-info-section section-pad">
        <div className="business-details">
          <div className="business-details-intro">
            <SectionLabel number="01">BUSINESS INFORMATION</SectionLabel>
            <h2>Find us<br />in <em>Malang.</em></h2>
            <p>Nep Kid Production</p>
          </div>

          <div className="business-cards">
            <article className="business-card business-address-card">
              <MapPin aria-hidden="true" size={20} />
              <div>
                <span className="business-label">ADDRESS</span>
                <address className="business-value">Perum Bumi Mondoroko Raya AA-39, Singosari, Malang, East Java, Indonesia</address>
              </div>
            </article>
            <article className="business-card">
              <Instagram aria-hidden="true" size={20} />
              <div>
                <span className="business-label">INSTAGRAM BUSINESS</span>
                <a className="business-value business-link" href={instagramUrl} target="_blank" rel="noopener noreferrer">@nepkidproduction <ArrowUpRight aria-hidden="true" size={15} /></a>
              </div>
            </article>
            <article className="business-card">
              <MessageCircle aria-hidden="true" size={20} />
              <div>
                <span className="business-label">WHATSAPP BUSINESS</span>
                <a className="business-value business-link" href={whatsappUrl} target="_blank" rel="noopener noreferrer">(+62) 822-3008-7311 <ArrowUpRight aria-hidden="true" size={15} /></a>
              </div>
            </article>
          </div>
        </div>

        <section className="business-inquiries" aria-labelledby="business-inquiries-heading">
          <div>
            <SectionLabel number="02">PROFESSIONAL INQUIRIES</SectionLabel>
            <h2 id="business-inquiries-heading">Let’s make<br /><em>something meaningful.</em></h2>
          </div>
          <div className="business-inquiries-copy">
            <p>For freelance writing projects, ebook-related inquiries, music production, and professional collaborations, please get in touch via <a href={`mailto:${businessEmail}`}>email</a> or the <Link href="/contact">contact form</Link> on this website.</p>
            <p>I welcome opportunities to collaborate with clients, publishers, artists, and creative professionals.</p>
            <div className="business-contact-actions">
              <a className="pill-link" href={`mailto:${businessEmail}`}><Mail aria-hidden="true" size={16} /> EMAIL NEP KID PRODUCTION <ArrowUpRight aria-hidden="true" size={15} /></a>
              <Link className="text-link" href="/contact">CONTACT FORM <ArrowUpRight aria-hidden="true" size={15} /></Link>
            </div>
          </div>
        </section>
      </section>
    </SiteShell>
  );
}
