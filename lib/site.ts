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
    tag: 'Sangha',
    date: '11.18.26',
    title: 'Sitting together: a weekly circle for technologists who meditate',
    position: '8% 10%',
  },
  {
    tag: 'Dialogues',
    date: '11.04.26',
    title: 'Can a machine be compassionate? Notes from our monks & engineers salon',
    position: '88% 52%',
  },
  {
    tag: 'Retreat',
    date: '10.27.26',
    title: 'Three silent days offline, and what we learned about attention',
    position: '50% 2%',
  },
]
