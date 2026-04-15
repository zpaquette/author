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
    synopsis: `In the kingdom of Faramourn, where the mystical realm of Naru lies beyond the Veil, young Ashford Dal is an emerging Veilwalker—one of the rare few who can traverse between worlds and harness the power of the Blade Arts. After the death of his mentor Rufus, Ashford travels to the Academy of the Veil.
Determined to find his place and master his powers, Ashford enrolls at the Academy of the Veil in Granclif. There, he finds friendship, rivalry, and new challenges as he hones his abilities. However, a dark power stirs beyond the Veil, led by the Arcfiend Graymark and the Queen of Spirits, who seek to weaken Faramourn's magical defenses.
Ashford embarks on a dangerous journey into Naru, facing spirits, fiends, and the Queen of Spirits herself, Ashford must push his abilities to the limit to save those taken and protect the boundary between worlds. In doing so, he learns that true strength lies not only in magic but in the trust and bonds forged with others.
`,
    excerpt: `"It's breaking free!" Anna shouted, fear edging her voice.
	Not if I can help it, Ashford thought, determination hardening in his chest. He offered a silent prayer: Lightbringer, please help me.
	Grabbing his right arm with his left to brace it, he pointed the blazing sword toward the fiend. “O’ Light, ancient and boundless, bearer of truth and wrath, let thy radiance blaze forth, burning away all shadows of deceit. In the name of the Lightbringer, deliver your final reckoning—Iudicium!”
	The power of the incantation surged into him, fiercer than any spell he had ever cast. It was an overwhelming torrent, threatening to crush him from the inside out. His muscles screamed in agony, and he felt as though his very soul were being set ablaze. The pain was so intense, it nearly forced his eyes to roll back in his head, his knees buckling under the weight of it all. Still, he stood firm, the light from his relic blazing ever brighter.
	A white magic circle exploded from the tip of his blade, ancient symbols in the language of Naru forming and moving along its intricate rings and lines. The circle spun, gathering more light until it glowed blindingly bright.
	With a sound like thunder, a beam of pure radiance erupted forth. It tore through the flaming winds, shattered the walls of sludge and blood, and slammed into the fiend. The force was so immense that the fiend’s upper half disintegrated instantly, obliterated in the searing light.`,
    buyLinks: [
      { label: 'Amazon', url: 'https://www.amazon.com/Queen-Spirits-Veilborne-Book-ebook/dp/B0DLTV2Y84/ref=sr_1_3?crid=3HZKCFQ8IFX0M&dib=eyJ2IjoiMSJ9.f4uvER9YBhj_XptqKwJh1j-aidS9dWsK6VghRMaaUOHmwhe-6WRTm9qpXq-vcexe1ZipOZBjC9WOCKnxXsCxHOzTa4dfJ1hYoFQ3KQH-K2oi6dsaXlhsh-HAbWJcXNMnT937R2rB1p_LB0HQpZ0_psra1Ay7FR3fIRlVHFfKfBKMFGN93BvcrxuJ9mwXBtFxgrYDFr8DzulGwEbkiULGMNQuvoAOzzfsl08bvsS-TJw.KtarZ3SiIdrCxxhUM474h7WgN2tHB-6Nxg936k1Aru8&dib_tag=se&keywords=The+Queen+of+Spirits&qid=1774714719&sprefix=the+queen+of+spirit%2Caps%2C287&sr=8-3' },
      { label: 'Barns & Noble', url: 'https://www.barnesandnoble.com/w/the-queen-of-spirits-zachary-paquette/1146502851?ean=9798218543884' },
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
