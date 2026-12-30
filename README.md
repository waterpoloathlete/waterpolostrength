# Water Polo Strength

Source for waterpolostrength.com — free strength, conditioning, and injury-prevention
guides for water polo players. Built with [Eleventy](https://www.11ty.dev/), a static
site generator: you write plain text (Markdown) files, and it builds fast, plain HTML
pages. No database, no monthly hosting bill.

## How to add a new article

1. Duplicate any file in `src/articles/` (e.g. `src/articles/dryland-conditioning.md`) and rename it — the filename becomes the URL, so use lowercase words separated by hyphens, e.g. `src/articles/core-strength-basics.md`.
2. Edit the top block between the `---` lines (the "front matter"):
   ```yaml
   ---
   layout: article.njk
   title: "Your Article Title"
   description: "One sentence describing the article, shown in search results and article lists."
   topic: strength        # must be one of: fundamentals, strength, injury-prevention, conditioning
   tags: ["article", "strength"]   # second value must match topic
   date: 2026-03-01
   ---
   ```
3. Write the article below the second `---` in plain Markdown:
   - `## Heading` for section headings
   - `**bold**`, `*italic*`
   - `- item` for bullet lists, `1. item` for numbered lists
4. Save. If you're running the site locally (`npm run serve`), the new page appears automatically. It will also show up automatically on its topic hub page and on `/articles/`.

To add a whole new topic (rare), add an entry to `src/_data/topics.js` — a new hub page is generated automatically at `/topics/<slug>/`.

## Running it locally

```bash
npm install
npm run serve
```

Opens the site at `http://localhost:8080` and rebuilds live as you edit files.

## Building for deployment

```bash
npm run build
```

Outputs the finished static site to `_site/` — this is the folder that gets deployed.

## Deploying (free, GitHub Pages)

Pushing to the `main` branch builds and publishes the site through
`.github/workflows/deploy.yml`. The custom domain is set in the repository under
Settings → Pages, and the DNS records live at Squarespace. Leave the MX records alone.

## SEO basics already wired in

- Every page has a title, meta description, canonical URL, and Open Graph tags
- `sitemap.xml` and `robots.txt` are generated automatically from real content
- Fast, plain HTML with no client-side JavaScript to slow it down — good for both ranking and mobile users
