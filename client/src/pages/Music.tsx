import { ArrowUpRight, Headphones, Music2, Radio } from "lucide-react";
import { Link } from "wouter";
import { PageHeading, SectionLabel, SiteShell } from "@/components/SiteShell";
import { musicEntries, sorted } from "@/lib/siteContent";
import { safeExternalHref, safeMediaSrc } from "@/lib/siteLinks";
import { releasedMusicHub } from "@/lib/commerceCatalog";

const spotifyArtistPage = "https://open.spotify.com/artist/6hgFMQhON9PZFbzYf86tIX?si=6WPmgH7hSm60BRqj_0ckaA";
const spotifyArtistEmbed = "https://open.spotify.com/embed/artist/6hgFMQhON9PZFbzYf86tIX?utm_source=generator&theme=1";

export default function Music() {
  const entries = { data: sorted(musicEntries) };
  const musicHref = safeExternalHref(releasedMusicHub);
  return (
    <SiteShell>
      <section className="page-hero simple-page-hero music-hero">
        <div className="page-hero-copy">
          <PageHeading eyebrow="MUSIC PRODUCTION · 04" title={<>Make space<br />for <em>sound.</em></>} description="Listen to released tracks and find streaming destinations through the official music link hub." />
          {musicHref && <a className="pill-link" href={musicHref} target="_blank" rel="noopener noreferrer">LISTEN TO RELEASED MUSIC <ArrowUpRight size={16} /></a>}
        </div>
        <div className="page-hero-art sound-art" aria-hidden="true"><div className="sound-rings"><i /><i /><i /><i /></div><Music2 size={48} strokeWidth={1.1} /></div>
      </section>

      <section className="music-releases section-pad">
        <div className="section-heading-row">
          <div><SectionLabel number="01">RELEASES &amp; PREVIEWS</SectionLabel><h2>Music out<br /><em>in the world.</em></h2></div>
          <p>Browse the released music and streaming destinations in Fendy’s link hub.</p>
        </div>
        {entries.data && entries.data.length > 0 ? <div className="music-entry-list">{entries.data.map(entry => {
          const audioSrc = safeMediaSrc(entry.mediaUrl);
          const streamHref = safeExternalHref(entry.externalUrl);
          return <article className="track-placeholder managed-track" key={entry.id}><div className="track-art"><Music2 size={29} strokeWidth={1.1} /></div><div className="track-copy"><span className="availability">{entry.publication || "MUSIC RELEASE"}</span><h3>{entry.title}</h3><p>{entry.summary}</p>{audioSrc && <audio controls preload="none" src={audioSrc} aria-label={`Audio preview: ${entry.title}`} />}{streamHref && <a className="text-link" href={streamHref} target="_blank" rel="noopener noreferrer">LISTEN ON STREAMING <ArrowUpRight size={15} /></a>}</div></article>;
        })}</div> : <>
          <article className="track-placeholder">
            <div className="track-art"><Music2 size={29} strokeWidth={1.1} /></div>
            <div className="track-copy"><span className="availability">RELEASED MUSIC · LISTEN ONLINE</span><h3>Fendy Satria — released music</h3><p>Open the official link hub to choose a streaming platform and listen to released tracks.</p>{musicHref && <a className="text-link" href={musicHref} target="_blank" rel="noopener noreferrer">OPEN MUSIC LINKTREE <ArrowUpRight size={15} /></a>}</div>
          </article>
          <div className="audio-note"><Headphones size={18} /><span>Direct audio previews are not hosted here; use the official streaming links above.</span></div>
        </>}
      </section>

      <section className="music-details section-pad">
        <div className="music-detail-card spotify-artist-card">
          <div className="spotify-card-heading">
            <span>02 / LISTEN ON SPOTIFY</span>
            <a href={spotifyArtistPage} target="_blank" rel="noopener noreferrer">ARTIST PAGE <ArrowUpRight size={14} /></a>
          </div>
          <div className="spotify-player-shell">
            <iframe className="spotify-artist-frame" src={spotifyArtistEmbed} title="Fendy S. Tulodo on Spotify" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" />
          </div>
        </div>
        <div className="music-detail-card music-detail-card-rust"><span>03 / STREAMING PLATFORMS</span><Music2 size={25} strokeWidth={1.2} /><h3>Listen elsewhere.</h3><p>Choose from the streaming destinations listed on the official music hub.</p>{musicHref && <a className="text-link music-hub-link" href={musicHref} target="_blank" rel="noopener noreferrer">OPEN MUSIC LINKTREE <ArrowUpRight size={15} /></a>}</div>
      </section>

      <section className="contact-band section-pad"><p className="eyebrow">MUSIC &amp; COLLABORATION</p><h2>Have a sound<br /><em>in mind?</em></h2><Link className="pill-link" href="/contact">START A CONVERSATION <ArrowUpRight size={16} /></Link></section>
    </SiteShell>
  );
}
