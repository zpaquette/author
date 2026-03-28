/**
 * Lightweight SEO helper — sets document title and updates <meta> tags.
 * No external dependencies; works with any Vue 3 setup.
 */

const SITE_NAME = 'Zachary Paquette'
const DEFAULT_DESCRIPTION = 'Official website of Zachary Paquette, author of fantasy and grimdark fiction.'
const DEFAULT_IMAGE = '/og-image.jpg'

function setMeta(name, content, property = false) {
  const attr = property ? 'property' : 'name'
  let el = document.querySelector(`meta[${attr}="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export function useSeo({ title, description, image } = {}) {
  const fullTitle = title ? `${title} — ${SITE_NAME}` : `${SITE_NAME} — Fantasy & Grimdark Fiction`
  const desc = description ?? DEFAULT_DESCRIPTION
  const img = image ?? DEFAULT_IMAGE

  document.title = fullTitle
  setMeta('description', desc)

  // Open Graph
  setMeta('og:title', fullTitle, true)
  setMeta('og:description', desc, true)
  setMeta('og:image', img, true)
  setMeta('og:type', 'website', true)

  // Twitter card
  setMeta('twitter:card', 'summary_large_image')
  setMeta('twitter:title', fullTitle)
  setMeta('twitter:description', desc)
  setMeta('twitter:image', img)
}
