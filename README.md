# Aperçu Website

A minimalist personal website for documenting projects at the intersection of finance, security, and AI.

**Live site:** https://apercu.ai

---

## Quick Start (Deployment)

### Option 1: Cloudflare Pages (Recommended)

Since you already own apercu.ai through Cloudflare, this is the simplest deployment method.

#### Step 1: Upload to GitHub

1. Open **GitHub Desktop**
2. Click **File → Add Local Repository** (or drag the folder)
3. If it's not a repo yet, click **Create Repository**
4. Name it `apercu-site`
5. Click **Publish Repository**
6. Make sure "Keep this code private" is **unchecked** (Cloudflare Pages free tier requires public repos)

#### Step 2: Connect Cloudflare Pages

1. Log in to [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Click **Workers & Pages** in the left sidebar
3. Click **Create Application** → **Pages** → **Connect to Git**
4. Authorize GitHub and select your `apercu-site` repository
5. Configure build settings:
   - **Project name:** `apercu-site`
   - **Production branch:** `main`
   - **Build command:** (leave empty)
   - **Build output directory:** (leave empty or `/`)
6. Click **Save and Deploy**

#### Step 3: Connect Your Domain

1. After deployment, go to your project in Cloudflare Pages
2. Click **Custom domains** tab
3. Click **Set up a custom domain**
4. Enter `apercu.ai`
5. Cloudflare will automatically configure DNS since you own the domain there

**Your site will be live at https://apercu.ai within minutes!**

---

## File Structure

```
apercu-site/
├── index.html              # Homepage
├── css/
│   └── style.css           # All styles
├── js/
│   └── main.js             # Navigation, animations
├── about/
│   └── index.html          # About page
├── projects/
│   ├── index.html          # Projects listing
│   ├── fund/
│   │   └── index.html      # Fun(d) project
│   ├── clawdbot/
│   │   └── index.html      # Clawdbot project
│   └── tckr/
│       └── index.html      # TCKR project
├── blog/
│   ├── index.html          # Blog listing
│   ├── building-apercu/
│   │   └── index.html      # Sample blog post
│   ├── ai-augmented-audit/
│   │   └── index.html      # Placeholder post
│   └── second-brain-finance/
│       └── index.html      # Placeholder post
└── README.md               # This file
```

---

## How to Add Content

### Adding a New Blog Post

1. Create a new folder in `/blog/` with your post slug (e.g., `my-new-post`)
2. Copy an existing post's `index.html` as a template
3. Update:
   - `<title>` tag
   - `<meta name="description">` tag
   - `<h1>` post title
   - Post content in the `<article>` section
4. Add a link to the post in `/blog/index.html`
5. Optionally add to homepage "Recent Writing" section in `/index.html`
6. Commit and push to GitHub → Cloudflare auto-deploys

### Adding a New Project

1. Create a new folder in `/projects/` with the project slug
2. Copy an existing project's `index.html` as a template
3. Update all content (title, description, overview, metadata)
4. Update the SVG placeholder or add a real image
5. Add a card for the project in `/projects/index.html`
6. Update project navigation links (prev/next) in related projects
7. Commit and push to GitHub

### Embedding Tweets

To embed a tweet on the blog page or in a post:

1. Go to the tweet on twitter.com
2. Click the three dots menu (•••)
3. Select "Embed Tweet"
4. Copy the `<blockquote>` code
5. Paste it in place of the placeholder divs in `/blog/index.html` or within a post
6. Uncomment the Twitter widget script at the bottom of the page:
   ```html
   <script async src="https://platform.twitter.com/widgets.js"></script>
   ```

---

## Design System

### Colors

| Name | Hex | Usage |
|------|-----|-------|
| Background Primary | `#FAFAF9` | Main background |
| Background Secondary | `#F5F5F4` | Cards, sections |
| Background Tertiary | `#E7E5E4` | Subtle backgrounds |
| Text Primary | `#1C1917` | Headings, body |
| Text Secondary | `#78716C` | Subtext, descriptions |
| Text Tertiary | `#A8A29E` | Muted text, dates |
| Accent | `#292524` | Buttons, emphasis |
| Border | `#D6D3D1` | Borders, dividers |

### Typography

- **Headings:** Instrument Serif (serif)
- **Body:** DM Sans (sans-serif)

### Spacing Scale

The site uses CSS custom properties for consistent spacing:
- `--space-xs`: 0.5rem
- `--space-sm`: 0.75rem
- `--space-md`: 1rem
- `--space-lg`: 1.5rem
- `--space-xl`: 2rem
- `--space-2xl`: 3rem
- `--space-3xl`: 4rem
- `--space-4xl`: 6rem
- `--space-5xl`: 8rem

---

## Customization

### Changing Colors

Edit the CSS variables at the top of `/css/style.css`:

```css
:root {
  --color-bg-primary: #FAFAF9;
  --color-text-primary: #1C1917;
  /* etc... */
}
```

### Changing Fonts

1. Update the Google Fonts link in each HTML file's `<head>`
2. Update the font-family variables in `/css/style.css`

### Adding Dark Mode

The CSS already includes dark mode variables (commented). To enable:
1. Add a toggle button to the header
2. Add JavaScript to toggle a class on `<body>`
3. Use CSS to swap color variables when dark mode is active

---

## Technical Notes

### No Build Step Required

This is a static HTML/CSS/JS site. No npm, no build process, no framework. Just files served directly.

### Performance

- Google Fonts are preconnected for faster loading
- CSS is minimal and specific
- JavaScript is vanilla and lightweight
- Animations use CSS transforms (GPU accelerated)

### SEO Basics Included

- Semantic HTML structure
- Meta descriptions on all pages
- Open Graph tags for social sharing
- Proper heading hierarchy

### Mobile Responsive

All pages are fully responsive. The navigation converts to a slide-out menu on screens under 768px.

---

## Deployment Checklist

Before going live:

- [ ] Update all `@roundsquarre` references if you get a new X handle
- [ ] Verify Substack URL is correct (`apercuai.substack.com`)
- [ ] Replace tweet embed placeholders with real tweets (optional)
- [ ] Write real content for placeholder blog posts
- [ ] Test on mobile device
- [ ] Test all navigation links

---

## Support

For questions or help with the site, you can:
- Start a new Claude conversation and share this README for context
- Reference the site structure above when asking for changes

---

Built with care by Claude for Julius @ Aperçu.
