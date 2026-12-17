# Athaya Rana Mahdiyah — Personal Portfolio (Vite + React + TypeScript `.tsx`)

Proyek portofolio editorial siap jalan menggunakan **Vite + React 19 + TypeScript (`.tsx`)**.

## Cara Menjalankan di Lokal

```bash
cd personal-portfolio-tsx
npm install
npm run dev
```

Secara default, Vite akan membuka pratinjau lokal di `http://localhost:5173/`.

## Build Produksi

```bash
npm run build
npm run preview
```

## Struktur Folder

```text
personal-portfolio-tsx/
├── package.json
├── vite.config.ts
├── tsconfig.json
├── index.html
├── public/
│   └── assets/
│       ├── fonts/      # Brier-Bold.woff2 & MonaSans-Variable.woff2
│       └── images/     # 6 visual editorial WebP
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── data/
    │   └── portfolioData.ts
    ├── hooks/
    │   └── useMotionSystem.ts
    └── components/
        ├── CustomCursor.tsx
        ├── Header.tsx
        ├── Hero.tsx
        ├── About.tsx
        ├── Expertise.tsx
        ├── SelectedWorks.tsx
        ├── Experience.tsx
        ├── Gallery.tsx
        └── Contact.tsx
```

## Catatan Kustomisasi
- Perbarui tautan placeholder **Email**, **Instagram**, dan **LinkedIn** di `src/components/Contact.tsx`.
- Tambah atau edit daftar proyek dan pengalaman langsung di `src/data/portfolioData.ts`.
