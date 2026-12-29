import { useEffect } from "react";
import { Route, Switch, useLocation } from "wouter";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import About from "./pages/About";
import Writing from "./pages/Writing";
import Ebooks from "./pages/Ebooks";
import Music from "./pages/Music";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import BusinessInfo from "./pages/Studio";
import NotFound from "./pages/NotFound";

const pageMeta: Record<string, { title: string; description: string }> = {
  "/": { title: "Fendy S. Tulodo | Writer, Ebook Creator & Music Producer", description: "Explore the work of Fendy S. Tulodo, a freelance writer, ebook creator, and music producer based in Malang, Indonesia." },
  "/about": { title: "About Fendy | Nep Kid Production", description: "Meet Fendy S. Tulodo, working across writing, ebooks, and music under Nep Kid Production in Malang, Indonesia." },
  "/writing": { title: "Writing Portfolio | Fendy S. Tulodo", description: "Articles, editorial contributions, research-based articles, long-form writing, and writing services by Fendy S. Tulodo." },
  "/ebooks": { title: "Ebook Store | Fendy S. Tulodo", description: "Explore Indonesian- and English-language ebooks from Nep Kid Production. Catalog and purchase links are being prepared." },
  "/music": { title: "Music Production | Fendy S. Tulodo", description: "Music production, releases, specialties, and listening links from Fendy S. Tulodo." },
  "/services": { title: "Writing Services | Fendy S. Tulodo", description: "Article, blog, editorial, research-based, and long-form writing services. Send a project inquiry or request a quotation." },
  "/contact": { title: "Contact | Fendy S. Tulodo", description: "Contact Fendy S. Tulodo in Malang, Indonesia for writing projects, ebook inquiries, and music collaborations." },
  "/studio": { title: "Business Information | Nep Kid Production", description: "Business address and professional inquiry details for Nep Kid Production in Singosari, Malang, East Java." },
};

function RouteMetadata() {
  const [location] = useLocation();
  useEffect(() => {
    const meta = pageMeta[location] ?? { title: "Page not found | Fendy S. Tulodo", description: "The requested page could not be found." };
    document.title = meta.title;
    let description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!description) { description = document.createElement("meta"); description.name = "description"; document.head.appendChild(description); }
    description.content = meta.description;
    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = meta.title;
    const ogDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if (ogDescription) ogDescription.content = meta.description;
    const robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (robots) robots.content = !pageMeta[location] ? "noindex,nofollow" : "index,follow";
  }, [location]);
  return null;
}

function Router() {
  return (
    <>
      <RouteMetadata />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/writing" component={Writing} />
        <Route path="/ebooks" component={Ebooks} />
        <Route path="/music" component={Music} />
        <Route path="/services" component={Services} />
        <Route path="/contact" component={Contact} />
        <Route path="/studio" component={BusinessInfo} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark" switchable>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
