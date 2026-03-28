import { marked } from 'marked'

// Configure marked for clean HTML output
marked.setOptions({
  gfm: true,
  breaks: false,
})

/**
 * Parse YAML-style frontmatter from a raw markdown string.
 * Handles simple key: value pairs (strings, arrays in bracket notation).
 */
function parseFrontmatter(raw) {
  const match = raw.match(/^---\n([\s\S]+?)\n---\n?([\s\S]*)$/)
  if (!match) return { frontmatter: {}, body: raw }

  const frontmatter = {}
  match[1].split('\n').forEach((line) => {
    const colonIdx = line.indexOf(':')
    if (colonIdx === -1) return
    const key = line.slice(0, colonIdx).trim()
    const val = line.slice(colonIdx + 1).trim()

    // Parse array values like [a, b, c]
    if (val.startsWith('[') && val.endsWith(']')) {
      frontmatter[key] = val
        .slice(1, -1)
        .split(',')
        .map((s) => s.trim().replace(/^['"]|['"]$/g, ''))
    } else {
      frontmatter[key] = val
    }
  })

  return { frontmatter, body: match[2] }
}

/**
 * Extract a slug from a post filename like "2024-03-10-welcome.md"
 * The slug is everything after the date prefix.
 */
function slugFromPath(path) {
  const filename = path.split('/').pop().replace('.md', '')
  // Strip YYYY-MM-DD- prefix if present
  return filename.replace(/^\d{4}-\d{2}-\d{2}-/, '')
}

function dateFromPath(path) {
  const filename = path.split('/').pop()
  const match = filename.match(/^(\d{4}-\d{2}-\d{2})/)
  return match ? match[1] : ''
}

// Eagerly load all .md files in the posts directory
const rawModules = import.meta.glob('@/content/posts/*.md', { query: '?raw', import: 'default' })

/**
 * Returns a sorted array of post metadata objects (no body rendered).
 */
export async function getAllPosts() {
  const posts = await Promise.all(
    Object.entries(rawModules).map(async ([path, loader]) => {
      const raw = await loader()
      const { frontmatter } = parseFrontmatter(raw)
      return {
        slug: slugFromPath(path),
        title: frontmatter.title ?? 'Untitled',
        date: frontmatter.date ?? dateFromPath(path),
        excerpt: frontmatter.excerpt ?? '',
        tags: frontmatter.tags ?? [],
        path,
      }
    })
  )
  // Sort newest first
  return posts.sort((a, b) => (a.date < b.date ? 1 : -1))
}

/**
 * Returns a single post with rendered HTML body.
 */
export async function getPostBySlug(slug) {
  const entry = Object.entries(rawModules).find(([path]) => slugFromPath(path) === slug)
  if (!entry) return null

  const [path, loader] = entry
  const raw = await loader()
  const { frontmatter, body } = parseFrontmatter(raw)

  return {
    slug,
    title: frontmatter.title ?? 'Untitled',
    date: frontmatter.date ?? dateFromPath(path),
    excerpt: frontmatter.excerpt ?? '',
    tags: frontmatter.tags ?? [],
    html: marked(body),
  }
}
