# Lumina Dental — Demo Concept Website

Dental clinic demo for **Lumina Dental, Sector 4, Uttara, Dhaka**
(2nd Google Sheet client 1, NEW-2026-001). Built 25 Dec 2026 from collected
Sheet + Google Maps + Facebook data, in the approved blue design.
Clinic not contacted.

## Run locally

```bash
cd client
npm install
npm run dev
```

## Production build

```bash
npm run build   # output: dist/
npm run preview
```

## Deploy on Vercel

- **Root Directory:** `client`
- **Framework:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- `vercel.json` is included (cache + security headers). HashRouter is used,
  so no rewrites are needed.

## Structure

```
client/
  public/images/        optimized WebP clinic images
  src/
    components/common/  buttons, headings, hours pill, icons, reveal
    components/cards/   service, doctor cards
    components/forms/   WhatsApp appointment form
    components/layout/  navbar, footer
    sections/           hero + homepage sections
    pages/              Home + inner pages (code-split)
    routes/             AppRoutes (HashRouter)
    layouts/            MainLayout (floating WhatsApp, mobile bottom bar)
    hooks/              useOpeningStatus, useReveal
    utils/              whatsapp, booking preselect, safe draft, hours, validation
    constants/          nav links, time slots, service icons
    data/data.json      SINGLE SOURCE OF TRUTH for all client data
```

## Confirm before sending / launch

- WhatsApp: booking form opens wa.me/8801730204001 as a demo route.
  The number is verified as the clinic phone, but WhatsApp is NOT verified -
  confirm with the clinic before sending.
- No email is shown (two conflicting emails found).
- Demo price ranges are shown with a "Demo price" badge (none verified);
  clinic must confirm/replace every range before launch.
- Doctor qualifications, ownership and full team details to be confirmed.
  Demo profile specialty/qualification/experience/about text is labelled
  "Demo profile — clinic will confirm". Consultation photo identity TBC.
- Google rating 3.8/22 and Facebook 100% recommend (15 reviews) checked
  25 Dec 2026. Three patient stories are labelled "Demo review".
- Old Sector 9 / 2024 interior photos are not used as the new clinic.
- Booking draft saves only name/phone/service on-device for 7 days.
- Generated demo images (demo-operatory/reception/smile-treatment.webp) are labelled "Demo image" in the UI and are not clinic photos. Real images are the consultation + exterior WebP files.

## Revision 25 Dec 2026 night
- Real treatment + before/after whitening + Prof. Dr. Shahed Jahan poster images added (WebP in public/images).
- Why Choose Us, Smile Results (/results), Clinic News, Blog (/blog + 9 demo articles in src/data/blog-data.json + single pages) added.
- Two doctor cards (Dr. Shaila Ahmed Munia, Prof. Dr. Shahed Jahan - role at Lumina to confirm).
- Service/price cards polished with Book preselection; prices remain "Price on consultation".
- New SVG Lumina logo (tooth outline + blue swoosh) in navbar/footer + favicon.svg.
- Breadcrumb, per-page SEO title/meta, robots.txt, sitemap.xml (replace demo domain before launch).

## Revision — last-project alignment + demo data (25 Dec 2026)
- Homepage order same family as last project: hero, exterior/quick-info +
  verified trust strip, About, Services, dark demo-price section, Why Choose,
  Smile Results, Doctors, Gallery, Reviews, News, Blog, FAQ, Appointment
  (How booking works 3 steps), Map, Social, Footer.
- Beautiful doctor cards: big photo, Demo profile badge, role, demo
  qualification/experience, specialty chips, chamber + consultation days,
  View Details + Book (preselection). Single pages add demo about text and
  bookable treatment chips.
- Service detail pages `/services/:slug` for all 10 services: who needs it,
  what happens, aftercare, demo price range, Book preselection, related cards.
- Demo data (all labelled Demo in UI, separated in data.json `demoData`):
  demo price ranges, demo doctor profiles, 3 demo reviews, 9 demo blog
  articles, generated demo images. Clinic must replace/confirm all before launch.
- FAQ expanded: booking confirmation, whitening result varies, parking TBC,
  payment TBC, demo data explanation. Full English.
