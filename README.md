# Aperçu — Website

Landing page for **Aperçu**, a security intel harness customized to your tech stack.

> Aperçu helps AI-enabled teams and their agents understand which security risks matter
> to their actual tech stack, turning noisy public signals into source-backed alerts,
> recommended remediations, and enabling action.

**Live site:** https://apercu.ai

---

## File Structure

```
apercu-site/
├── index.html                              # Landing page
├── css/
│   └── style.css                           # Design system + all components
├── js/
│   └── main.js                             # Nav, scroll animations
├── about/
│   └── index.html                          # Mission, principles, who's behind it
├── notes/
│   ├── index.html                          # Field notes listing
│   ├── stack-context-is-the-filter/        # Published post
│   ├── advisory-to-pull-request/           # Placeholder post
│   └── alerts-agents-can-act-on/           # Placeholder post
└── README.md
```

Static HTML/CSS/JS. No build step, no framework, no dependencies.

---

## Landing Page Sections

| Anchor | Section | Job it does |
|--------|---------|-------------|
| — | Hero | Positioning + a live-looking example alert (the product's core artifact) |
| — | The problem | 41 advisories in, 2 alerts out — the noise-to-signal collapse |
| `#how` | How it works | Four steps: fingerprint → ingest → match & rank → enable action |
| `#alert` | The unit of work | What every alert carries: sources, ranking, remediation, audit trail |
| `#agents` | For agents | MCP/CLI surface, structured cases, policy boundaries |
| `#sources` | Sources | What it reads, and the three "every…" commitments |
| — | FAQ | The obvious objections, answered directly |
| `#access` | Early access | Email capture (posts to Substack) |

### Content conventions

- **Nothing is claimed without a source.** The example alert and CLI transcript are
  labelled as illustrative, and use a fictional alert ID (`APC-1184`) and package name.
  If you swap in real advisories, link the real records — the product's core promise is
  citation, and the marketing site shouldn't undercut it.
- **No fabricated metrics.** The metrics row states commitments ("every source is cited")
  rather than invented numbers. Replace with real figures once they exist.

---

## Design System

### Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-bg-primary` | `#FAFAF9` | Main background |
| `--color-bg-secondary` | `#F5F5F4` | Tinted sections, cards |
| `--color-text-primary` | `#1C1917` | Headings, body |
| `--color-text-secondary` | `#78716C` | Subtext |
| `--color-text-tertiary` | `#A8A29E` | Muted labels, dates |
| `--color-ink` | `#1C1917` | Dark console/product surfaces |
| `--color-ink-text` | `#E7E5E4` | Text on ink |
| `--color-signal` | `#B45309` | The single accent — signal amber |
| `--color-signal-bright` | `#F59E0B` | Accent on dark surfaces |
| `--sev-critical` / `--sev-high` / `--sev-moderate` / `--sev-low` | | Alert severity badges |

One accent only. Amber is reserved for "this is signal" — matched chips, step numbers,
severity, agent actions. Don't spend it on decoration.

### Typography

- **Display:** Instrument Serif — headlines only
- **Body:** DM Sans
- **Mono:** JetBrains Mono — chips, alert metadata, code, anything that should read as
  machine output

### Key components

- `.console` / `.console__bar` — dark product surface with a title bar
- `.alert` — the alert case file (severity, rationale, matched stack, diff, sources, actions)
- `.chip` / `.chip--match` / `.chip--ink` — tech-stack fingerprint pills
- `.compare` — the noise → signal before/after
- `.steps`, `.feature-grid`, `.source-grid`, `.metrics`, `.faq`
- `.section--ink` — dark section wrapper that recolors headings, text, and buttons

Spacing uses the `--space-*` scale; type uses fluid `clamp()` sizes. Both are defined at
the top of `css/style.css`.

---

## Editing

### Changing the example alert

The alert lives inline in `index.html` under the hero. Keep the
`.console__caption` disclaimer if the content stays fictional; remove it only when the
example is a real, correctly-cited advisory.

### Adding a note

1. Create a folder under `/notes/` with the post slug
2. Copy `notes/stack-context-is-the-filter/index.html` as the template
3. Update `<title>`, `<meta name="description">`, Open Graph tags, `<h1>`, and body
4. Add it to the listing in `/notes/index.html`

### Email capture

All forms submit to `https://apercuai.substack.com/subscribe` via GET, carrying the
`email` field, opening in a new tab. To switch providers, update the `action` on the
`.signup-form` in `index.html` and the `.newsletter__form` blocks in `/about/` and
`/notes/`.

---

## Deployment

Cloudflare Pages, connected to this repository:

- **Build command:** (none)
- **Build output directory:** `/`
- **Production branch:** `main`

Pushes to the production branch deploy automatically. Custom domain `apercu.ai` is
configured under the project's **Custom domains** tab.

---

## Checklist Before Launch

- [ ] Confirm the X handle (`@roundsquarre`) and Substack URL are current
- [ ] Decide whether the example alert stays illustrative or becomes a real cited advisory
- [ ] Replace the commitment metrics with real numbers when there's a real deployment
- [ ] Write the two placeholder notes, or unlink them from `/notes/index.html`
- [ ] Add a proper OG image (`og:image`) for link previews
- [ ] Test on a real mobile device — nav drawer, alert card overflow, FAQ toggles
