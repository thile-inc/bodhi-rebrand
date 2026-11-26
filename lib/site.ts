export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'buddhism-ai', label: 'Buddhism x AI' },
  { id: 'community', label: 'Community' },
  { id: 'about', label: 'About' },
] as const

export const offerings = [
  {
    title: 'Mindful Machines',
    tag: 'Essay',
    image: '/images/prayer.jpg',
    alt: 'Dark Buddha statue with palms pressed together against a grey backdrop',
    fit: 'cover' as const,
  },
  {
    title: 'The Middle Way of Code',
    tag: 'Talk',
    image: '/images/collage.jpg',
    alt: 'Collage of Buddha heads, hands in mudras and seated figures on textured paper',
    fit: 'cover' as const,
  },
  {
    title: 'Attention, Without Craving',
    tag: 'Practice',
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
