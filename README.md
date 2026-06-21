# Disability in Dermatology

A professional advocacy website built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com). Content is separated from layout so you can customize text, logos, partners, and highlights without touching components. Deploys to [Vercel](https://vercel.com) with zero extra config.

---

## Quick Start (first time on a new machine)

You only need **one thing installed manually**: [Node.js](https://nodejs.org/) version **22.12 or newer** (includes npm). Everything else is installed automatically by the startup script.

### macOS / Linux

```bash
cd Disability_In_Dermatology_Website
./start.sh
```

If you get a permission error the first time:

```bash
chmod +x start.sh
./start.sh
```

### Windows (PowerShell)

```powershell
cd Disability_In_Dermatology_Website
.\start.ps1
```

If PowerShell blocks the script, run this once:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
.\start.ps1
```

### What the startup script does

1. Checks that Node.js 22.12+ and npm are installed (prints install links if missing)
2. Runs `npm install` to download all project dependencies (Astro, Tailwind, etc.)
3. Starts the local dev server at **http://localhost:4321**

Press `Ctrl+C` to stop the server.

### After the first run

Once dependencies are installed, you can also use:

```bash
npm start        # start dev server only
npm run setup    # reinstall dependencies (e.g. after pulling updates)
npm run build    # build for production
npm run preview  # preview production build locally
```

---

## Prerequisites

| Requirement | Version | How to get it |
| ----------- | ------- | ------------- |
| **Node.js** | 22.12.0+ | [nodejs.org](https://nodejs.org/) — use the LTS installer |
| **npm** | (bundled with Node) | Installed automatically with Node.js |

**Optional** — if you use [nvm](https://github.com/nvm-sh/nvm):

```bash
nvm install    # reads .nvmrc in this repo (Node 22)
nvm use
./start.sh
```

### Project dependencies (installed automatically)

You do **not** install these yourself — `start.sh` / `npm install` handles them:

| Package | Purpose |
| ------- | ------- |
| `astro` | Site framework |
| `tailwindcss` + `@tailwindcss/vite` | Styling |
| `remark-gfm` | Markdown tables and formatting |

All versions are pinned in `package-lock.json` for reproducible installs.

---

## Cheat Sheet — Where to Edit What

| What you want to change | Put image files here | Edit this file |
| ----------------------- | -------------------- | -------------- |
| **Main site logo** | `public/images/` | `src/config/site.ts` |
| **Partner logos & listings** | `public/images/partners/` | `src/data/partners.ts` |
| **Highlight cards & links** | — | `src/content/highlights/*.md` |
| **Page content** (About, Initiative, etc.) | — | `src/content/pages/*.md` |
| **Site name, hero, home page text** | — | `src/config/site.ts` |
| **Colors & theme** | — | `src/styles/global.css` |

You rarely need to edit anything in `src/components/` or `src/pages/` for normal content updates.

---

## Main Logo

### Step 1 — Add your image

Drop your logo file into:

```
public/images/
```

Supported formats: PNG, SVG, JPG. Example: `public/images/logo.png`

### Step 2 — Point to it in config

Open **`src/config/site.ts`** and update the `logo` block (around line 16):

```ts
logo: {
  src: '/images/logo.png',              // ← path to your file in /public
  alt: 'Disability in Dermatology logo',
  width: 48,
  height: 48,
},
```

The logo appears in the **header**, **footer**, and **home page hero**.

> The dashed border around the logo is a placeholder style. Once you have a final logo, you can remove the dashed border classes in `src/components/Logo.astro` if you prefer a clean look.

---

## Partner Logos & Listings

All partners live in **one file** — no need to create separate pages or components.

### Step 1 — Add partner logo images

Drop each partner's logo into:

```
public/images/partners/
```

Example: `public/images/partners/hospital-name.png`

### Step 2 — Edit the partners list

Open **`src/data/partners.ts`** and add or edit entries:

```ts
{
  name: 'Organization Name',
  type: 'clinical',        // community | academic | clinical | advocacy | other
  description: 'Brief description shown on the partner card.',
  location: 'City, State',               // optional
  website: 'https://example.org',        // optional — "Visit website" link
  logo: '/images/partners/hospital-name.png',  // optional — path in /public
  order: 1,                              // display order (lower = first)
  featured: true,                          // show on home page (see note below)
},
```

**To add a partner:** copy an existing entry, change the values, save.

**To remove a partner:** delete its entry from the array.

**Home page display:** the landing page shows up to **3 partners**, featured ones first, then others by `order`. Set `featured: true` to prioritize a partner on the home page. All partners always appear on the `/partners` page.

---

## Highlight Links

Each highlight is a small Markdown file in:

```
src/content/highlights/
```

Existing examples:
- `founding-research-project.md`
- `ada-compliance-guide.md`
- `patient-skin-check-resource.md`

### Edit an existing highlight

Open any `.md` file and edit the frontmatter at the top (between the `---` lines):

```yaml
---
title: My Research Project
date: 2025-06-01
category: research     # research | guideline | partnership | education | news
summary: Short description shown on the card.
order: 1
featured: true         # show on home page
link: https://drive.google.com/your-paper.pdf
linkLabel: View research
---
```

| Field | What it does |
| ----- | ------------ |
| `title` | Card heading |
| `date` | Shown on the card |
| `category` | Badge label on the card |
| `summary` | Body text on the card |
| `order` | Sort order (lower = first) |
| `featured` | `true` = appears on home page |
| `link` | **Where the button goes** — required for a clickable card |
| `linkLabel` | Button text (defaults to `"View work"` if omitted) |

**`link` accepts:**
- External URLs: `https://example.com/my-paper.pdf` (opens in a new tab)
- Internal pages: `/initiative`
- Internal sections: `/initiative#patient-resources`

### Add a new highlight

1. Create a new file in `src/content/highlights/`, e.g. `my-new-project.md`
2. Add the frontmatter above (with your values)
3. Save — it automatically appears on `/highlights` and the home page if `featured: true`

---

## Site Name, Hero & Home Page

Open **`src/config/site.ts`**:

```ts
export const site = {
  name: 'Disability in Dermatology',
  tagline: '...',
  email: 'contact@disabilityindermatology.org',
  // ...
};

export const hero = {
  eyebrow: 'Advocacy Initiative',
  headline: 'Accessible dermatologic care for every patient',
  subheadline: '...',
  primaryCta: { label: 'Our Initiative', href: '/initiative' },
  secondaryCta: { label: 'Learn About Us', href: '/about' },
};

export const pillars = [ /* home page focus cards */ ];
export const homeCta = { /* bottom banner on home page */ };
```

---

## Page Content (About, Initiative, Partners, Highlights)

Pages live in **`src/content/pages/`** as Markdown files.

```yaml
---
title: Page Title
description: Short description for SEO and the page header
order: 1
showInNav: true
template: default
---
```

| `template` value | Use for |
| ---------------- | ------- |
| `default` | Standard text page (About) |
| `initiative` | Initiative page — adds table of contents sidebar |
| `partners` | Partners intro + auto-lists all entries from `partners.ts` |
| `highlights` | Highlights intro + auto-lists all entries from `highlights/` |

**Add a page:** create `src/content/pages/my-page.md` with `showInNav: true` → appears at `/my-page` and in navigation automatically.

**Remove a page:** delete the file or set `showInNav: false`.

Write page body content in Markdown below the frontmatter.

---

## Colors & Theme

Brand colors are defined at the top of **`src/styles/global.css`**:

| Token | Color | Used for |
| ----- | ----- | -------- |
| `brand-800` / `brand-900` | Dark blue | Header, buttons, footer, headings, section borders |
| `accent` | Rust orange | Highlight cards, links, badges, CTA button |

To change colors, edit the hex values in the `@theme` block in `global.css`.

---

## Project Structure

```
public/
├── images/
│   ├── logo.png              ← main logo (you add this)
│   └── partners/             ← partner logos (you add these)
│       └── org-name.png

start.sh                      ← run this to set up & start locally (Mac/Linux)
start.ps1                     ← run this to set up & start locally (Windows)
.nvmrc                        ← Node version for nvm users

src/
├── config/
│   └── site.ts               ← site name, main logo, hero, home page
├── content/
│   ├── pages/                ← About, Initiative, Partners, Highlights pages
│   └── highlights/           ← one .md file per highlight (with link)
├── data/
│   └── partners.ts           ← ALL partners + logos in one file
├── styles/
│   └── global.css            ← colors and typography
├── components/               ← layout UI (rarely need editing)
├── pages/
│   ├── index.astro           ← home page layout
│   └── [slug].astro          ← dynamic routing for content pages
└── content.config.ts         ← content schemas (rarely need editing)
```

---

## Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import the repo
3. Vercel auto-detects Astro — no extra configuration needed
4. Click **Deploy**

Every push to your main branch triggers a new deployment.

---

## Commands

| Command | Action |
| ------- | ------ |
| `./start.sh` | **First-time setup** — install deps + start dev server (Mac/Linux) |
| `.\start.ps1` | **First-time setup** — install deps + start dev server (Windows) |
| `npm start` | Start dev server at `localhost:4321` (after first setup) |
| `npm run setup` | Reinstall dependencies |
| `npm run dev` | Same as `npm start` |
| `npm run build` | Build production site to `./dist/` |
| `npm run preview` | Preview the production build locally |

---

## Common Tasks Checklist

- [ ] **First time setup** → install [Node.js 22+](https://nodejs.org/), then run `./start.sh` (Mac/Linux) or `.\start.ps1` (Windows)
- [ ] Replace main logo → `public/images/` + `src/config/site.ts`
- [ ] Update site name & email → `src/config/site.ts`
- [ ] Add/edit partners & logos → `public/images/partners/` + `src/data/partners.ts`
- [ ] Add/edit highlight links → `src/content/highlights/*.md`
- [ ] Edit page text → `src/content/pages/*.md`
- [ ] Change colors → `src/styles/global.css`
- [ ] Deploy → push to GitHub, Vercel auto-deploys
