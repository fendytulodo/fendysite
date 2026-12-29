import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Mail, MapPin, Send } from "lucide-react";
import { PageHeading, SectionLabel, SiteShell } from "@/components/SiteShell";
import { releasedMusicHub } from "@/lib/commerceCatalog";
import { safeExternalHref } from "@/lib/siteLinks";

/** Inquiries are forwarded to nepkidproduction@gmail.com by Web3Forms (no server or database needed). */
const INQUIRY_ENDPOINT = "https://api.web3forms.com/submit";
/** Public Web3Forms access key (safe to ship in the browser). */
const WEB3FORMS_ACCESS_KEY = "7536bdc4-895e-4596-a526-6389a939d467";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [notificationSent, setNotificationSent] = useState<boolean | null>(null);
  const [isPending, setIsPending] = useState(false);
  const submitInquiry = { isPending };
  const musicHref = safeExternalHref(releasedMusicHub);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(false);
    setError("");
    setNotificationSent(null);
    const values = new FormData(event.currentTarget);
    if (String(values.get("website") ?? "").trim()) { setSubmitted(true); formRef.current?.reset(); return; }
    setIsPending(true);
    fetch(INQUIRY_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `New inquiry: ${String(values.get("service") ?? "General inquiry")}`,
        from_name: "Fendy S. Tulodo website",
        name: String(values.get("name") ?? ""),
        email: String(values.get("email") ?? ""),
        replyto: String(values.get("email") ?? ""),
        service: String(values.get("service") ?? "General inquiry"),
        message: String(values.get("message") ?? ""),
      }),
    })
      .then(async response => {
        const result = await response.json().catch(() => ({}));
        if (!response.ok || result.success !== true) throw new Error("Inquiry failed");
        setSubmitted(true); setNotificationSent(true); setError(""); formRef.current?.reset();
      })
      .catch(() => { setError("Your inquiry could not be saved just now. Please try again in a moment."); })
      .finally(() => setIsPending(false));
  };

  return (
    <SiteShell>
      <section className="page-hero contact-hero">
        <div className="page-hero-copy">
          <PageHeading eyebrow="CONTACT · 06" title={<>Let’s start<br /><em>a conversation.</em></>} description="For writing projects, ebook inquiries, music collaborations, or a simple hello." />
          <div className="location-chip"><MapPin size={15} /> MALANG, INDONESIA</div>
        </div>
        <div className="contact-hero-art" aria-hidden="true"><span>HELLO</span><i /></div>
      </section>

      <section className="contact-content section-pad">
        <div className="contact-info">
          <SectionLabel number="01">PROFESSIONAL INQUIRIES</SectionLabel>
          <h2>Good projects<br />begin with <em>a note.</em></h2>
          <p>Share a little about what you’re working on.</p>
          <div className="contact-detail"><Mail size={18} /><div><span>PROFESSIONAL EMAIL</span><p><a href="mailto:nepkidproduction@gmail.com">nepkidproduction@gmail.com</a></p></div></div>
          <div className="contact-detail"><MapPin size={18} /><div><span>BASED IN</span><p>Malang, Indonesia</p></div></div>
          <div className="contact-links-note"><span>LINKEDIN · MUSIC PLATFORMS · SOCIAL</span><div className="contact-link-stack"><a className="text-link contact-music-link" href="https://www.linkedin.com/in/fendytulodo/" target="_blank" rel="noopener noreferrer">LINKEDIN PROFILE <ArrowUpRight size={15} /></a>{musicHref && <a className="text-link contact-music-link" href={musicHref} target="_blank" rel="noopener noreferrer">FENDY SATRIA · MUSIC LINKTREE <ArrowUpRight size={15} /></a>}</div><p>Other social links will be added if provided.</p></div>
        </div>
        <form ref={formRef} className="inquiry-form" onSubmit={handleSubmit}>
          <p className="eyebrow">PROJECT INQUIRY</p>
          <label>Your name<input name="name" required maxLength={100} autoComplete="name" placeholder="Name" /></label>
          <label>Email address<input name="email" type="email" required maxLength={320} autoComplete="email" placeholder="you@example.com" /></label>
          <label>What’s this about?
            <select name="service" defaultValue="General inquiry">
              <option>General inquiry</option><option>Article writing</option><option>Blog writing</option><option>Editorial writing</option><option>Research-based writing</option><option>Long-form content</option><option>Ebook inquiry</option><option>Music collaboration</option>
            </select>
          </label>
          <label>Your message<textarea name="message" required minLength={10} maxLength={5000} rows={5} placeholder="A few details about the project, scope, and timing…" /></label>
          <label className="honeypot" aria-hidden="true">Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
          {error && <p className="form-message form-error" role="alert">{error}</p>}
          {submitted && <p className="form-message form-success" role="status"><Check size={17} /> {notificationSent === true ? "Thanks — your inquiry has been saved and emailed to the site owner." : notificationSent === false ? "Thanks — your inquiry was saved, but the email notification could not be delivered. The owner can still access it in the private inbox." : "Thanks — your inquiry has been received."}</p>}
          <button className="pill-link form-submit" type="submit" disabled={submitInquiry.isPending}>{submitInquiry.isPending ? "SENDING…" : "SEND INQUIRY"}<Send size={16} /></button>
          <p className="form-privacy">Your name, email, inquiry topic, and message are stored for follow-up and emailed to the site owner. Please do not include sensitive personal information.</p>
        </form>
      </section>
    </SiteShell>
  );
}
