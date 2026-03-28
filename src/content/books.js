import queenOfSpiritsImg from '@/assets/imgs/The-Queen-of-Spirits-original.jpg'
import hexeImg from '@/assets/imgs/HEXE-original.jpg'

export const books = [
  {
    slug: 'the-queen-of-spirits',
    title: 'The Queen of Spirits',
    subtitle: 'A Vielborne Book',
    cover: queenOfSpiritsImg,
    genre: ['Fantasy'],
    published: '2024',
    status: 'available',
    synopsis: `Replace this with your actual book synopsis. Here you would describe the world, the stakes, and the characters that draw readers in. Keep it compelling and atmospheric — give them a taste of the darkness and complexity that defines grimdark fiction.

This is where you hook the reader. Show them why this story matters. What does the protagonist risk? What is the world losing? What makes your take on the genre fresh?`,
    excerpt: `This is where you'd place a short, gripping excerpt from your book — ideally an opening scene or a pivotal moment that showcases your voice and style. Make it visceral. Make it memorable.`,
    buyLinks: [
      { label: 'Amazon', url: 'https://amazon.com' },
      { label: 'Kindle', url: 'https://amazon.com' },
    ],
    featured: true,
  },
  {
    slug: 'hexe',
    title: 'HEXE',
    subtitle: 'The Daughter of Rage: Book 1',
    cover: hexeImg,
    genre: ['Dark Fantasy', 'Grimdark'],
    published: '2026',
    status: 'coming-soon',
    synopsis: `This is your upcoming release. Build anticipation here. Describe the world and the conflict without giving too much away. Readers who loved your first book will want to know what comes next.`,
    excerpt: '',
    buyLinks: [],
    featured: false,
  },
]

export function getBookBySlug(slug) {
  return books.find((b) => b.slug === slug) ?? null
}
