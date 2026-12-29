import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";
import { SiteShell } from "@/components/SiteShell";

export default function NotFound() {
  const [, setLocation] = useLocation();
  return (
    <SiteShell>
      <section className="not-found">
        <p className="eyebrow">404 · PAGE NOT FOUND</p>
        <h1>That page<br /><span>isn’t here.</span></h1>
        <p>The address may have changed, or the page may not exist. Return to the home page to continue exploring.</p>
        <button className="pill-link" type="button" onClick={() => setLocation("/")}><ArrowLeft size={16} /> BACK TO HOME</button>
      </section>
    </SiteShell>
  );
}
