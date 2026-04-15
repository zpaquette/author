# Sanity CMS Integration Plan

## The Short Answers

**Can we keep all the frontend design and work?** Yes, 100%. Sanity is a headless backend — it has no opinion about your frontend. Every Vue component, Tailwind class, layout, and design token stays exactly as-is.

**Do we need to move away from Vue?** No. Sanity ships a framework-agnostic JavaScript client (`@sanity/client`) that works in any environment. Vue stays.

---

## What Sanity Actually Is

Sanity is a hosted headless CMS. You define your content schemas (what fields a "Blog Post" or "Book" has), and Sanity gives you:

- **A database and API** — content is stored in Sanity's cloud and queried via GROQ, their query language
- **Sanity Studio** — a configurable React-based admin UI where you create/edit content. You run it locally or deploy it separately from the main site.
- **An image CDN** — uploaded images are served from a global CDN with on-the-fly transforms (resize, crop, format conversion via URL params)
- **Free tier** — covers this site's scale with room to spare

The site itself never becomes "a Sanity site." It stays a Vue SPA that happens to fetch content from Sanity's API at runtime instead of reading local files at build time.

---

## What Changes vs. What Stays

### STAYS — No changes needed

| What | Where |
|------|-------|
| All Vue components | NavBar, SiteFooter, PostCard, BookCard, BuyLinks, NotifySignup |
| All views | HomeView, BooksView, BookDetailView, BlogView, BlogPostView, AboutView |
| All Tailwind CSS styling | Dark zinc-950/amber-500 design, all layout |
| Vue Router + URL structure | All routes stay identical |
| `useSeo.js` | Just gets fed data from Sanity instead of hardcoded values |
| Vite build pipeline | `npm run build` still produces a static `dist/` |
| S3 + CloudFront deployment | No SSR needed; site stays a plain SPA |
| Brevo newsletter integration | `NotifySignup.vue` unchanged |

### REPLACES

| Current | Replaced By |
|---------|-------------|
| `src/content/posts/*.md` files | Sanity "Post" documents |
| `src/content/books.js` hardcoded array | Sanity "Book" documents |
| Book cover image imports in `books.js` | Sanity image assets on CDN |
| `src/composables/useBlogPosts.js` | Rewritten to fetch via GROQ |
| Custom frontmatter parser | Sanity GROQ queries |
| `marked` library (if using Portable Text) | `@portabletext/vue` component |

### NEW ADDITIONS

| What | Purpose |
|------|---------|
| `@sanity/client` npm package | API client for GROQ queries |
| `@sanity/image-url` npm package | Builds CDN image URLs with transforms |
| `src/lib/sanity.js` | Sanity client config (project ID, dataset) |
| `src/composables/useBooks.js` | Async replacement for `books.js` direct import |
| Updated `useBlogPosts.js` | GROQ queries instead of `import.meta.glob` |
| `studio/` directory | Sanity Studio project + schema definitions |

---

## Content Schemas

### Post

```
title         string
slug          slug (auto-generated from title)
publishedAt   datetime
excerpt       text (short summary)
tags          array of strings
body          Portable Text OR markdown string (see decision below)
```

### Book

```
title         string
subtitle      string
slug          slug
cover         image (Sanity asset → CDN)
genre         array of strings
published     string (year)
status        'available' | 'coming-soon'
synopsis      text
excerpt       text (pull quote)
buyLinks      array of { label, url }
featured      boolean
```

---

## The One Big Decision: Portable Text vs. Markdown

This is the only genuine fork in the road.

**Sanity's native rich text format is Portable Text** — structured JSON stored in Sanity, not markdown. Two approaches:

### Option A — Portable Text (recommended)

- Blog post bodies are written in Sanity Studio's WYSIWYG editor
- Stored as structured JSON (headings, paragraphs, bold, links, images all as typed objects)
- Rendered in Vue with `@portabletext/vue`: replace `<div v-html="post.html">` with `<PortableText :value="post.body" />`
- No markdown parsing. No `marked` library. Cleaner long-term.
- **Tradeoff:** Slight learning curve if you prefer writing markdown; WYSIWYG editing in Studio is visual instead

### Option B — Keep Markdown

- Store post body as a plain `text` field in Sanity
- Keep `marked` library; render the same way as now
- You'd still write markdown, just in the Sanity Studio text editor instead of `.md` files
- **Tradeoff:** Less "native" Sanity — you lose inline image insertion and some Studio features, but it works fine

Both options are fully viable. Portable Text is the intended Sanity path; markdown is the pragmatic migration path.

---

## Data Fetching Pattern

Currently content is loaded at **build time** via `import.meta.glob`. With Sanity it becomes **runtime API calls**:

```
Component mounts
  → calls composable (useBlogPosts / useBooks)
  → composable runs GROQ query via @sanity/client
  → Sanity CDN returns JSON
  → component renders data
```

Views will need `isLoading` refs and skeleton/spinner states while fetches resolve. Sanity queries are fast (global CDN, typically <100ms), so the loading flash is brief.

**Pinia caching opportunity:** Pinia is already installed but unused. Sanity integration is the natural first use — store fetched content in a Pinia store so navigating back to a page doesn't re-fetch.

---

## Image Handling

Currently book covers are ES module imports bundled by Vite. With Sanity:

1. Upload images to Sanity Studio → they get a stable CDN URL
2. `@sanity/image-url` builds URLs with optional transforms:
   ```js
   imageUrlBuilder(sanityClient).image(book.cover).width(400).auto('format').url()
   ```
3. `BookCard.vue` and `BookDetailView.vue` `:src` bindings point to CDN URLs
4. Author photo in `AboutView.vue` can also move to Sanity (as a global "Site Settings" singleton document)

The Vite gotcha about static `src="/path"` vs. dynamic `:src="'/path'"` is no longer relevant — all image sources come from the API.

---

## Environment Variables

Two new variables in `.env.local` (already gitignored):

```
VITE_SANITY_PROJECT_ID=xxxxxxxx
VITE_SANITY_DATASET=production
```

Get these from the Sanity dashboard after creating the project.

---

## Content Migration

There are 3 blog posts and 2 books to migrate. Small enough to re-enter manually in Sanity Studio — no migration script needed.

Estimated time: 30–60 minutes of data entry.

---

## Phased Implementation Order

### Phase 1 — Sanity Setup
1. Create a project at sanity.io — get the project ID
2. Run `npm create sanity@latest` in a `studio/` subdirectory of the repo
3. Define `post` and `book` schema files in Studio
4. Run Studio locally, verify it loads

### Phase 2 — Content Migration
5. Re-enter all 2 books in Studio (cover images, all fields)
6. Re-enter all 3 blog posts (copy/paste body content)
7. Publish all documents

### Phase 3 — API Client
8. `npm install @sanity/client @sanity/image-url` in the main site
9. Create `src/lib/sanity.js` with client config
10. Test a GROQ query in the browser console

### Phase 4 — Replace Blog
11. Rewrite `src/composables/useBlogPosts.js` to use GROQ
12. Update `BlogView.vue` and `BlogPostView.vue` with loading states
13. Decide and implement Portable Text vs. markdown body rendering

### Phase 5 — Replace Books
14. Create `src/composables/useBooks.js`
15. Update `BooksView.vue`, `BookDetailView.vue`, `HomeView.vue`, `AboutView.vue`

### Phase 6 — Images
16. Install `@sanity/image-url`
17. Update image bindings in `BookCard.vue` and `BookDetailView.vue`
18. Move author photo to Sanity, update `AboutView.vue`

### Phase 7 — Polish
19. Add Pinia stores for caching if desired
20. Verify `useSeo.js` is populated from Sanity data in all views
21. Full test pass: blog list, blog post, book list, book detail, home page
22. Deploy and verify from production

---

## Files to Modify

- [src/composables/useBlogPosts.js](src/composables/useBlogPosts.js) — full rewrite
- [src/content/books.js](src/content/books.js) — retired; replaced by composable
- [src/views/HomeView.vue](src/views/HomeView.vue) — async book/post data
- [src/views/BooksView.vue](src/views/BooksView.vue) — async via `useBooks.js`
- [src/views/BookDetailView.vue](src/views/BookDetailView.vue) — async + CDN images
- [src/views/BlogView.vue](src/views/BlogView.vue) — loading state
- [src/views/BlogPostView.vue](src/views/BlogPostView.vue) — body rendering change
- [src/views/AboutView.vue](src/views/AboutView.vue) — async books, CDN author photo

## Files to Create

- `src/lib/sanity.js` — client config
- `src/composables/useBooks.js` — async book data
- `studio/` — Sanity Studio project + schemas

---

## What This Doesn't Change

- The site is still a static SPA. `npm run build` produces a `dist/` folder. S3 + CloudFront deployment is unchanged.
- All existing URLs work identically.
- SEO: `useSeo.js` continues to work; it just receives data from composables instead of hardcoded values.
- Performance: The site remains fast. Sanity's CDN is globally distributed and content is typically cached after first load.
- The biggest visible change is: you edit content in Sanity Studio, hit Publish, and it appears on the live site within seconds — no code change, no git commit, no deploy needed.
