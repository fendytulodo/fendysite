import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { Link } from "wouter";
import { useTheme } from "@/contexts/ThemeContext";

const navigation = [
  ["Home", "/"],
  ["About me", "/about"],
  ["Writing", "/writing"],
  ["Ebooks", "/ebooks"],
  ["Music", "/music"],
  ["Services", "/services"],
  ["Contact", "/contact"],
] as const;
const brandLogo = "/images/nep-kid-production-logo.png";

export function SiteShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme, switchable } = useTheme();
  const mainRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const wasMenuOpenRef = useRef(false);
  const scrollProgressRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = mainRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const directSections = Array.from(root.children).filter(
      (element): element is HTMLElement => element instanceof HTMLElement && element.matches("section:not(.hero)"),
    );
    const detailTargets = Array.from(root.querySelectorAll<HTMLElement>(
      ".hero-copy, .hero-portrait, .page-hero-copy, .page-hero-art",
    ));
    const targets = Array.from(new Set([...directSections, ...detailTargets]));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });

    targets.forEach((element, index) => {
      element.classList.add("nui-reveal");
      element.style.setProperty("--nui-reveal-delay", `${(index % 3) * 90}ms`);
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("nui-menu-open", menuOpen);
    const main = mainRef.current;
    const footer = footerRef.current;
    if (!menuOpen) {
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      if (wasMenuOpenRef.current) menuToggleRef.current?.focus({ preventScroll: true });
      wasMenuOpenRef.current = false;
      return () => document.body.classList.remove("nui-menu-open");
    }

    wasMenuOpenRef.current = true;
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");
    navRef.current?.querySelector<HTMLAnchorElement>("a[href]")?.focus({ preventScroll: true });

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const keepFocusInNavigation = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const focusable = Array.from(
        headerRef.current?.querySelectorAll<HTMLElement>(".theme-toggle:not([disabled]), .menu-toggle:not([disabled]), #primary-navigation a[href]") ?? [],
      ).filter(element => element.tabIndex >= 0);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("keydown", keepFocusInNavigation);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("keydown", keepFocusInNavigation);
      document.body.classList.remove("nui-menu-open");
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
    };
  }, [menuOpen]);

  useEffect(() => {
    let frame = 0;
    const updateProgress = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const available = document.documentElement.scrollHeight - window.innerHeight;
        const progress = available > 0 ? Math.min(1, Math.max(0, window.scrollY / available)) : 0;
        if (scrollProgressRef.current) scrollProgressRef.current.style.transform = `scaleX(${progress})`;
        frame = 0;
      });
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const moveCursor = (event: PointerEvent) => {
      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
      cursor.classList.add("is-visible");
    };
    const setHoverState = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest("a, button, input, select, textarea")) {
        cursor.classList.add("is-active");
      } else {
        cursor.classList.remove("is-active");
      }
    };
    document.addEventListener("pointermove", moveCursor, { passive: true });
    document.addEventListener("pointerover", setHoverState, { passive: true });
    return () => {
      document.removeEventListener("pointermove", moveCursor);
      document.removeEventListener("pointerover", setHoverState);
    };
  }, []);

  return (
    <div className="site-shell">
      <div className="nui-scroll-progress" ref={scrollProgressRef} aria-hidden="true" />
      <header ref={headerRef} className={`site-header ${menuOpen ? "menu-open" : ""}`}>
        <Link href="/" className="brand-lockup" aria-label="Fendy S. Tulodo and Nep Kid Production — home" onClick={() => setMenuOpen(false)}>
          <img className="brand-logo" src={brandLogo} alt="Nep Kid Production logo" />
          <span className="brand-name">FENDY S. TULODO</span>
        </Link>
        <p className="header-descriptor">NEP KID PRODUCTION<br /><span>WRITING · EBOOKS · MUSIC</span></p>
        <p className="header-location">MALANG, INDONESIA</p>
        <div className="header-controls">
          {switchable && (
            <button
              className="theme-toggle"
              type="button"
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              aria-pressed={theme === "dark"}
              onClick={() => toggleTheme?.()}
            >
              {theme === "dark" ? <Sun size={17} strokeWidth={1.5} /> : <Moon size={17} strokeWidth={1.5} />}
            </button>
          )}
          <button
            ref={menuToggleRef}
            className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen(open => !open)}
          >
            {menuOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={23} strokeWidth={1.5} />}
          </button>
        </div>
        <nav ref={navRef} id="primary-navigation" className={`nav-panel ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation" aria-hidden={!menuOpen}>
          <div className="nav-panel-inner">
            <span className="nav-kicker">EXPLORE THE PRACTICE</span>
            {navigation.map(([label, href], index) => (
              <Link key={href} href={href} className="nav-link" onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>
                <span className="nav-index">0{index + 1}</span>{label}<ArrowUpRight aria-hidden="true" size={22} strokeWidth={1.5} />
              </Link>
            ))}
            <span className="nav-note">Independent work, made in Malang.</span>
          </div>
        </nav>
      </header>
      <main className="site-main" ref={mainRef}>{children}</main>
      <footer ref={footerRef} className="site-footer">
        <div className="footer-top">
          <div>
            <img className="footer-brand-logo" src={brandLogo} alt="Nep Kid Production" />
            <p className="eyebrow">NEP KID PRODUCTION · MALANG, INDONESIA</p>
            <p className="footer-line">Words, ideas<br />and sound.</p>
          </div>
          <Link href="/contact" className="footer-cta">Have a project in mind?<span>Let’s talk <ArrowUpRight size={17} /></span></Link>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Fendy S. Tulodo</span>
          <span>FREELANCE WRITER · EBOOK CREATOR · MUSIC PRODUCER</span>
          <Link href="/studio">BUSINESS INFO</Link>
          <Link href="/">BACK TO TOP ↑</Link>
        </div>
      </footer>
      <div className="nui-cursor" ref={cursorRef} aria-hidden="true" />
    </div>
  );
}

export function PageHeading({ eyebrow, title, description }: { eyebrow: string; title: ReactNode; description?: string }) {
  return (
    <div className="page-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {description && <p className="page-lede">{description}</p>}
    </div>
  );
}

export function SectionLabel({ number, children }: { number: string; children: ReactNode }) {
  return <p className="section-label"><span>{number}</span>{children}</p>;
}
