# MD MINHAJ UDDIN — Personal Identity Portfolio

A cinematic, 3D personal introduction for **Minhaj** — Class XI, HSC Batch 2028.
Built to be projected in a classroom: teachers, classmates, friends and family.

> A personal introduction, **not a résumé**. No invented achievements, no private
> information, no photograph that has not been supplied and approved.

---

## Design direction

A **black anodized instrument console crossed with gothic tracery** — the dark
machined panel of a telescope control desk, engraved with legends.

| | |
|---|---|
| Surface | Obsidian `#060608` · panel `#101116` · raised `#17181F` |
| Anchor | Instrument blue `#4C8DFF` — hairlines, active state, one glow |
| Accent | Dim brass `#C8A96A` — used only twice: the quote, and *Faith* |
| Display | Bebas Neue (monumental) |
| Voice | Instrument Serif italic (the human lines) |
| UI / legends | IBM Plex Sans + IBM Plex Mono, tracked small-caps |

**Layout signature:** a fixed 88px left instrument rail carrying the section
ticks, a vertical `MINHAJ — HSC 2028` spine and a live scroll-progress hairline.

---

## Run locally

```bash
npm ci
npm run dev      # development
npm run build    # production -> dist/
npx tsc --noEmit # type-check
```

---

## Launch on the internet

The site is a **single self-contained `index.html`** (all imagery inlined as
base64), so it can be hosted anywhere with no configuration.

### Option A — GitHub Pages

Repository must be named **`minhaj224`**, under your account `osamabinepstien911`.

```bash
git remote add origin https://github.com/osamabinepstien911/minhaj224.git
git push -u origin main
```

Then on github.com, in that repository:

**Settings → Pages → Build and deployment → Source: `GitHub Actions`**

The workflow in `.github/workflows/deploy.yml` type-checks, builds and publishes
`dist/` automatically on every push to `main`. Live in ~2 minutes at:

```
https://osamabinepstien911.github.io/minhaj224/
```

### Option B — Netlify Drop (no git, ~10 seconds)

1. Run `npm run build`
2. Go to **app.netlify.com/drop**
3. Drag the `dist/` folder onto the page

You get a public URL immediately, free, no account required for a temporary
link. Connect an account to keep it permanently and set a custom subdomain such
as `minhaj224.netlify.app`.

### Option C — Vercel / Cloudflare Pages

Import the repository, framework preset **Vite**, build command `npm run build`,
output directory `dist`. Both free.

> **Note on the URL:** the address is determined by *where you host it*, not by
> anything in this code. To get a URL containing `minhaj224`, name the GitHub
> repository `minhaj224`, or set the Netlify subdomain to `minhaj224`.

---

## Editing content

**Everything factual lives in `src/data.ts`.** No layout or styling changes
needed to update it.

| What | Where |
|---|---|
| Institutions, level, batch, favourite subject | `EDUCATION` |
| About text, identity rows | `ABOUT_PARAGRAPHS`, `IDENTITY_ROWS` |
| The three words | `THREE_WORDS` |
| Games played / wishlist | `GAMES_PLAYED`, `GAMES_WISHLIST` |
| Anime, series, music | `MEDIA` |
| Inspiration themes | `INSPIRATION` |
| The quote | `QUOTE_CLAUSES` |
| **Beyond the Classroom** — add a category, a plate appears | `BEYOND_CATEGORIES` |
| Approved public profiles | `SOCIAL_PLACEHOLDERS` |

Adding a string to `BEYOND_CATEGORIES` creates a new placeholder card with no
redesign required.

---

## Privacy

This site publishes **no** phone numbers, email addresses, roll or ID numbers,
home address, family details, or any photograph that has not been supplied and
approved for publication. The contact form has no server attached — nothing is
transmitted. If a section has no approved content, it says so rather than
guessing.

---

## Presentation mode

Click **Presentation** in the top bar for classroom use:

- type scales to 20px, grain / parallax / word-drift switch off
- **← →** (or PageUp / PageDown) pages through all 12 sections, **Esc** exits
- also honours the viewer's OS *reduce motion* setting automatically
