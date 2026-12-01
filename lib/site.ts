export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'buddhism-ai', label: 'Buddhism x AI' },
  { id: 'community', label: 'Community' },
  { id: 'about', label: 'About' },
] as const

export const offerings = [
  {
    title: 'The Canon by Decision: Attention, Sediment, and What a Machine Can Know of the Dharma',
    subtitle: 'Before a model attends to a token, someone attended to a page.',
    tag: 'Essay',
    date: '11.27.26',
    href: 'https://bodhilabai.substack.com/p/the-canon-by-decision-attention-sediment',
    image: '/images/prayer.jpg',
    alt: 'Dark Buddha statue with palms pressed together against a grey backdrop',
    fit: 'cover' as const,
  },
  {
    title: 'What the System Wants, and Who Can Correct It',
    subtitle: 'Three intentions, declared, trained and enacted, and a voice nobody can correct.',
    tag: 'Essay',
    date: '11.27.26',
    href: 'https://bodhilabai.substack.com/p/what-the-system-wants-and-who-can',
    image: '/images/collage.jpg',
    alt: 'Collage of Buddha heads, hands in mudras and seated figures on textured paper',
    fit: 'cover' as const,
  },
  {
    title: 'Turning the Precision Dial: How Strongly Should a Mind Hold Its Own Model?',
    subtitle: 'Machines hold their model of the world at full strength by default. What transfers, and what breaks.',
    tag: 'Essay',
    date: '11.27.26',
    href: 'https://bodhilabai.substack.com/p/turning-the-precision-dial-how-strongly',
    image: '/images/hands-glow.jpg',
    alt: 'Glowing Buddha face and two hands in mudra floating in darkness',
    fit: 'cover' as const,
  },
]

export const journal = [
  {
    tag: 'Kyoto',
    date: '11.18.26',
    title: 'Kodaiji Temple: Mindar, the android Kannon who teaches the Heart Sutra',
    image: '/images/discovery/05-kodaiji-temple-android-kannon-mindar.webp',
    alt: 'Mindar, the android Kannon at Kodaiji Temple in Kyoto',
  },
  {
    tag: 'Seoul',
    date: '11.04.26',
    title: 'Jogyesa Temple: Gabi, the robot monk who took the precepts',
    image: '/images/discovery/06-jogyesa-temple-gabi-robot-monk.webp',
    alt: 'Gabi, the humanoid robot monk at Jogyesa Temple in Seoul',
    position: '92% 30%',
  },
  {
    tag: 'Kyoto',
    date: '10.27.26',
    title: 'Buddharoid: an AI robot monk at Shoren-in Temple',
    image: '/images/discovery/08-buddharoid-shoren-in-temple-demonstration.webp',
    alt: 'Buddharoid robot monk demonstrated at Shoren-in Temple',
  },
]

export const collageCrops = [
  { label: 'Buddha head with eye and hand fragments', position: '8% 10%' },
  { label: 'Reclining Buddha head resting on hand', position: '88% 52%' },
  { label: 'Buddha eyes with mudra hand and foot', position: '50% 2%' },
]
