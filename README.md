# FormReady v1.1 — 100% Free & Offline Exam Form Toolkit (PWA)

SSC, UPSC, Railway (RRB), Banking (IBPS/SBI), NEET/JEE, GATE, CTET, UP/State Police, Agniveer, PAN Card, Passport, Driving License aur Scholarship forms ke liye **100% private, offline, zero-server-cost** installable web app (PWA).

---

## Included Features
1. **Passport Photo Resizer (13 Presets + Custom)** — SSC, UPSC, Railway RRB, IBPS/Bank, NEET/JEE, GATE, CTET, UP/Police, Agniveer, PAN, Passport, Driving License, Scholarship; interactive Zoom & Crop; optional **Name & Date of Photo (DOP)** strip; exact `minKB`–`maxKB` compression.
2. **Signature, Thumb & Declaration Tool (10 Presets + Custom)** — Grey paper shadow cleaner, Black / Dark Blue / Original ink, plus **IBPS Left Thumb (20–50 KB)** & **Handwritten Declaration (50–100 KB)**.
3. **Image to PDF & Compressor** — Pure-JS PDF 1.4 generator (`100 KB`–`2 MB` target size, A4 / Fit-to-Image, grayscale option).
4. **Exact Age & Eligibility Calculator** — Years/Months/Days on any cutoff date with category relaxation (UR, EWS, OBC +3, SC/ST +5, PwBD +10).
5. **Persistent Form Day Checklist** — Offline auto-save in `localStorage`.
6. **Instant English / हिंदी Toggle**
7. **AdSense & Play Store Ready Files** — `privacy.html`, `robots.txt`, `sitemap.xml`, aur plug-and-play `monetization.js` (`enabled: false` by default).

---

## Earning / Ads Kaise Chalu Karein (30 Second)
`monetization.js` file kholein:
- **Google AdSense:** Approval milne ke baad `adsense.enabled = true`, apna `ca-pub-...` aur slot ID paste karein.
- **Affiliate Links (Books / Mock Tests):** `resources.enabled = true` aur apna Amazon/Flipkart/Test Series affiliate link daalein.
- **UPI Support:** `support.enabled = true` aur apna UPI link daalein.

---

## ₹0 Mein Live Kaise Karein (2 Minute Guide)

### Option A: Netlify Drop (No Coding!)
1. [app.netlify.com/drop](https://app.netlify.com/drop) kholein (free account).
2. **`formready`** folder drag-and-drop kar dein.
3. 10 second mein free **HTTPS link** mil jayega.

### Option B: GitHub Pages (Lifetime Free!)
1. GitHub par public repo banayein (e.g., `formready`).
2. Saari files upload karein.
3. **Settings → Pages → Deploy from branch (`main` / root) → Save**.

Deploy ke baad `sitemap.xml` aur `robots.txt` mein apna real live URL update karke **Google Search Console** mein submit karein.

---

## Phone Mein Install Kaise Karein
- **Android (Chrome):** Link kholein → **Install App** (ya `⋮` → **Add to Home screen / Install app**).
- **iPhone (Safari):** Link kholein → **Share** → **Add to Home Screen**.

---

## Project Structure
```text
formready/
├── index.html       # Main app shell (EN/HI, SEO, bottom nav)
├── privacy.html     # Bilingual Privacy Policy (AdSense & Play Store ready)
├── styles.css       # Light/Dark responsive UI + optional resource/ad styles
├── monetization.js  # Plug-and-play AdSense, Affiliate & UPI config (OFF by default)
├── app.js           # Core offline photo, sign, PDF, age & checklist engine
├── manifest.json    # PWA install metadata & shortcuts
├── sw.js            # Offline-first service worker (v1.1.0)
├── robots.txt       # Search engine crawl rules
├── sitemap.xml      # Google Search Console sitemap template
├── icons/           # 192px, 512px, maskable & favicon PNG icons
└── README.md        # Deploy, monetization & growth guide
```
