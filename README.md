# BYD Sales Landing Page

Landing page one-page untuk sales BYD, dibangun untuk konversi pengunjung jadi chat WhatsApp langsung ke sales.

**Referensi desain awal:** [officialbydserpong.com](https://www.officialbydserpong.com/)

## Tech Stack

- **Next.js 16** (App Router) — React framework dengan SSR/SSG untuk SEO
- **TypeScript** — type safety
- **Tailwind CSS v4** — styling (config via `app/globals.css`, bukan `tailwind.config.js`)
- **next/font** — Unbounded (display), Plus Jakarta Sans (body), IBM Plex Mono (angka/harga)

## Getting Started

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Cara Update Konten

Semua data yang sering berubah **wajib** diedit lewat 2 file ini — jangan hardcode di komponen:

| File | Isi |
|---|---|
| `data/site-config.ts` | Nama sales, nama dealer, nomor WhatsApp, foto profil, alamat, social media links, promo, value proposition |
| `data/products.ts` | List produk mobil (nama, harga, deskripsi, foto, benefit) |

### Nomor WhatsApp
Format: `62` + nomor tanpa `0` di depan, tanpa spasi/strip. Contoh: `6281234567890`.

### Gambar
Semua gambar disimpan di `public/images/`:
```
public/images/
├── profile-placeholder.jpg   → foto sales
├── promo-placeholder.jpg     → banner promo
└── products/
    ├── seal-placeholder.jpg
    └── ...
```
Path di `site-config.ts`/`products.ts` merujuk ke folder ini (`/images/...` = `public/images/...`).

Rekomendasi sebelum upload:
- Compress dulu (pakai [TinyPNG](https://tinypng.com) atau [Squoosh](https://squoosh.app))
- Foto profil sales: ~800x800px (persegi)
- Foto produk: ~1200x900px (rasio 4:3)
- Nama file huruf kecil + strip, tanpa spasi (`byd-seal-cosmos-black.jpg`)

### Google Maps Embed
Ambil URL dari atribut `src` di kode embed Google Maps (Share → Embed a map), isi ke `mapEmbedUrl` di `site-config.ts`. Jangan copy seluruh tag `<iframe>`-nya, cukup URL-nya aja.

### Matiin section Promo
Set `promo.active: false` di `site-config.ts` kalau lagi gak ada promo — section-nya otomatis hilang dari halaman.

## Struktur Project

```
app/
├── layout.tsx        # font, metadata SEO, JSON-LD structured data
├── page.tsx           # susunan section halaman utama
├── sitemap.ts         # auto-generate sitemap.xml
├── robots.ts           # auto-generate robots.txt
└── globals.css         # design tokens (warna, font)

components/              # 1 section = 1 file
data/
├── site-config.ts       # SEMUA data dynamic
└── products.ts           # list produk
```

## Design Tokens

Warna & font di-define sebagai CSS variable di `app/globals.css`, dipakai di komponen lewat Tailwind semantic class (`bg-accent`, `text-brass`, `border-line`, dll) — bukan hex code manual. Ganti tema cukup edit 1 file ini.

## SEO Checklist Sebelum Go-Live

- [ ] Ganti URL placeholder di `app/sitemap.ts` dan `app/robots.ts` dengan domain asli
- [ ] Isi metadata di `app/layout.tsx` (title, description) sesuai final
- [ ] Setup Google Search Console, submit sitemap
- [ ] Setup Google Analytics 4
- [ ] Test structured data di [Rich Results Test](https://search.google.com/test/rich-results)

## Deployment

Deploy via [Vercel](https://vercel.com), connect ke repo GitHub ini. Domain custom di-connect lewat Vercel dashboard → Settings → Domains.