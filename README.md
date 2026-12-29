# fendysite — Fendy S. Tulodo · Nep Kid Production

Website portofolio statis (React + Vite), di-hosting di Cloudflare Pages.

## Cloudflare Pages
- Build command: `pnpm build`
- Output folder: `dist`
- Setiap push ke branch `main` otomatis memperbarui web.

## Tempat mengedit
- Halaman: `client/src/pages/` (Home, About, Writing, Ebooks, Music, Services, Contact, Studio = Business Info)
- Header/menu/footer: `client/src/components/SiteShell.tsx`
- Daftar ebook: `client/src/lib/commerceCatalog.ts`
- Tulisan / musik / layanan tambahan: `client/src/lib/siteContent.ts`
- Gaya & warna: `client/src/index.css`
- Foto & logo: `client/public/images/`
- Formulir kontak: dikirim lewat FormSubmit ke nepkidproduction@gmail.com (`client/src/pages/Contact.tsx`)

## Lokal
`pnpm install` lalu `pnpm dev`.
