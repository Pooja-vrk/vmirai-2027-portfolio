# V-MIRAI 2027 — Official Institutional Sponsorship Portfolio Website

**24-Hour Womenathon · Vignan Institute of Technology and Science · Deshmukhi, Hyderabad**

---

## Project Structure

```
portfolio hackathon/
│
├── index.html          ← Single-page website (all sections)
├── styles.css          ← Full design system (tokens, layout, responsive)
├── scripts.js          ← Navigation, scroll reveal, image fallbacks
├── README.md           ← This file
│
└── assets/
    └── images/
        ├── hero/
        │   └── campus.jpg              ← SLOT 01 · VITS campus photograph
        │
        ├── leadership/
        │   ├── chairman.png            ← SLOT 02 · Dr. Lavu Rathaiah (Chairman)
        │   ├── ceo.jpg                 ← SLOT 03 · Mr. Shravan Boyapati (CEO)
        │   ├── principal.jpg           ← SLOT 04 · Dr. G. Durga Sukumar (Principal)
        │   └── wpc-head.jpg            ← SLOT 05 · Dr. CH. Divya (Head, WPC)
        │
        └── poster/
            └── vmirai-poster.jpg       ← Home page featured event poster
```

---

## Step 1 — Add Your Photographs

The website is designed to work without photographs (elegant placeholders appear automatically),
but adding real photos transforms the presentation completely.

### Hero — Campus Photograph (PRIORITY)
| Slot file | `assets/images/hero/campus.jpg` |
|---|---|
| Content | Exterior photograph of the VITS campus building |
| Recommended size | 1920 × 1080 px minimum |
| Orientation | Landscape |
| Format | JPG or WebP |

> The image automatically gets a navy gradient overlay so text remains readable.
> The original architecture stays clearly visible.

---

### Leadership Portraits
Save each file with the **exact filename** shown below.
Place all files inside `assets/images/leadership/`.

| Filename | Person | Designation |
|---|---|---|
| `chairman.png` | Dr. Lavu Rathaiah | Chairman |
| `ceo.jpg` | Mr. Shravan Boyapati | CEO |
| `principal.jpg` | Dr. G. Durga Sukumar | Principal |
| `wpc-head.jpg` | Dr. CH. Divya | Head, Women Protection Cell |

To add, remove, or edit leadership profiles later, open `index.html` and edit the `<article class="leader-card">` blocks inside `#leadership`.

**Photo specs:**
- Recommended size: **600 × 750 px** (4:5 portrait ratio)
- Format: JPG or WebP
- Object position is locked to `top center` so faces are always visible
- Do not crop faces out — full-face portraits work best

---

## Step 2 — Contact Details

All contact details are configured in `index.html`:

### Email
Configured as `wpc@vignanits.ac.in` (`id="ccEmail"`).

### Phone
Configured as `+91 96667 27434` (`tel:+919666727434`, `id="ccPhone"`).

### Instagram
Configured as `@vignanits_wpc` (`https://instagram.com/vignanits_wpc`, `id="ccInstagram"`).

---

## Step 3 — Publish for Free (No Custom Domain)

### Option A — Netlify Drop (Fastest — 60 seconds)
1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag and drop the entire **`portfolio hackathon`** folder onto the page.
3. Netlify generates a URL immediately — e.g. `random-name.netlify.app`
4. In Netlify's dashboard, rename the site to something like **`vmirai2027.netlify.app`** (free).
5. Share the link in sponsorship meetings.

### Option B — GitHub Pages
1. Create a free account at [https://github.com](https://github.com)
2. Click **New Repository** — name it `vmirai2027` — set it to Public.
3. Upload all files maintaining the same folder structure.
4. Go to **Settings → Pages → Source → main branch / root → Save**.
5. Your URL: `https://yourusername.github.io/vmirai2027`

### Option C — Framer (Free subdomain)
1. Go to [https://framer.com](https://framer.com) and create a free account.
2. Use **Import** or build a new project — reference this design for spacing and colours.
3. Publish on the free `.framer.website` subdomain.

---

## Customisation Reference

### Colours (edit in `styles.css` `:root` block)
```css
--c-navy:     #101B36;   /* Deep navy background */
--c-purple:   #7865B5;   /* Accent purple */
--c-lavender: #E9E5FA;   /* Soft lavender tints */
--c-gold:     #C5A66A;   /* Muted gold — use sparingly */
```

### Fonts (loaded from Google Fonts in `index.html`)
- **Manrope** — all headings and UI labels
- **Inter** — body text
- **Playfair Display** — editorial italic accents (tagline, quotes)

### Section order (in `index.html`)
1. `#hero` — Campus photo + event title
2. `#leadership` — Four institutional leaders
3. `#about` — About the initiative
4. `#domains` — 5 innovation domains
5. `#sponsorship` — Sponsorship opportunities
6. `#contact` — Contact details

---

*V-MIRAI 2027 · Vignan Institute of Technology and Science · Deshmukhi, Hyderabad, Telangana*
