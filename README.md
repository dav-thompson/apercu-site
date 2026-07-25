# Aperçu — Website

Landing page for **Aperçu**, a security intel harness customized to your tech stack.

> Aperçu helps AI-enabled teams and their agents understand which security risks matter
> to their actual tech stack, turning noisy public signals into source-backed alerts,
> recommended remediations, and enabling action.

**Positioning:** the user and their agents *declare* a project and its tech stack. The
third-party SaaS and open source behind it are monitored continuously, threats that
genuinely reach the declared environment are surfaced, and remediation is proposed
tailored to both the threat and the environment. In one line — it's a GRC analyst for
your security team.

Three things that copy must keep straight, because they're what makes the product
different from a scanner or a feed:

1. **Declared, not inferred.** Scope is registered explicitly, by a human or an agent.
2. **SaaS and OSS are co-equal.** Vendor bulletins, breach disclosures, and integration
   scope sit alongside dependency advisories — a scanner sees only the second half.
3. **Intel, not alerts.** The unit of work is a worked case with a tailored remediation,
   not a notification.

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
| — | Hero | "Declare your stack. Get an analyst on it." + the declaration artifact showing OSS, SaaS, exposure, and the week's counts |
| — | The problem | A feed can't do the analyst's job — 41 signals in, 2 briefs out |
| `#how` | How it works | Four steps: declare → monitor → judge → propose |
| `#intel` | The unit of work | Two side-by-side briefs, one OSS and one SaaS, each with a tailored remediation |
| — | What you get | The analyst's habits: citation, scoring, tailored fixes, auditable rulings |
| `#surface` | Coverage | Both halves of the third-party surface, plus the source types |
| `#agents` | For agents | Agents declare the stack *and* act on briefs; MCP/CLI, policy boundaries |
| — | FAQ | The obvious objections, including "is this a compliance product?" |
| `#access` | Early access | Email capture (posts to Substack) |

### Content conventions

- **Nothing is claimed without a source.** The briefs and CLI transcript are labelled as
  illustrative and use fictional IDs (`APC-1184`, `APC-1187`) and a fictional project. If
  you swap in real advisories, link the real records — the product's core promise is
  citation, and the marketing site shouldn't undercut it.
- **Never depict a named vendor having a security incident.** The SaaS brief describes the
  vendor by function ("your email-delivery vendor"), never by name. Real SaaS names appear
  only in the hero's *declared stack*, where they make no claim about the vendor. Keep that
  separation — a fabricated incident attributed to a real company is a legal problem, not a
  design choice.
- **No fabricated metrics.** Counts in the artifacts are captioned as fictional; the copy
  states commitments rather than invented performance numbers.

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
- `.declare` — the declaration artifact (project, who declared it, OSS, SaaS, exposure,
  and a `.declare__foot` stat row)
- `.alert` — a brief: severity, `.kind-tag` (OSS/SaaS), rationale, remediation, sources,
  actions. `.brief-grid` lays two of them side by side.
- `.chip` / `.chip--match` / `.chip--ink` — stack pills
- `.compare` — the signal → brief before/after
- `.steps`, `.feature-grid`, `.source-grid`, `.faq`
- `.section--ink` — dark section wrapper that recolors headings, text, and buttons

Spacing uses the `--space-*` scale; type uses fluid `clamp()` sizes. Both are defined at
the top of `css/style.css`.

---

## Editing

### Changing the example artifacts

The declaration lives inline in the hero; the two briefs live in the `#intel` section.
Keep the `.console__caption` disclaimers if the content stays fictional; remove one only
when that example is a real, correctly-cited advisory — and re-read the vendor-naming rule
above before touching the SaaS brief.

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
