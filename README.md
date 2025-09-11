# Gábor Beszedics – Önéletrajzi oldal


Modern, HR‑barát önéletrajzi oldal React + Vite + TypeScript stackkel, animációkkal és strukturált adatokkal.


## Főbb jellemzők
- 💚 Letisztult, zöld tónusú UI (Tailwind + saját márkaszínek)
- 🌀 Framer Motion animációk, lágy háttér‑blob
- 🧭 Fix felső menü, mobil hamburger, scroll‑spy
- 🔎 SEO + JSON‑LD (schema.org/Person) – LinkedIn/GitHub linkek
- 🧾 Nyomtatás/PDF export (print‑stílus optimalizáció, 1 oldalas összefoglaló)
- 🛠️ Tartalom külön fájlban (`src/data/content.ts`) – könnyű frissítés LinkedIn alapján
- ✅ **Vitest + Testing Library** smoke és rendezés tesztek
- 🚀 GitHub Pages deploy workflow minta


## Fejlesztés
```bash
npm i
npm run dev
```


## Tesztek futtatása
```bash
npm run test
# vagy interaktív nézetben
npm run test:watch
```


## Deploy GitHub Pages-re
Állítsd a `vite.config.ts` `base` mezőjét `'/<repo-nev>/'`-re, majd engedélyezd a Pages-t és add hozzá a standard Actions workflow-t.


## HR tippek
- Számszerűsített eredmények (KPI, %, időmegtakarítás)
- Kulcsszavak a hirdetésekkel összhangban
- PDF exporttal egyoldalasra optimalizálva