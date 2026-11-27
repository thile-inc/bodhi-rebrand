export type Person = {
  name: string
  role?: string
}

export type Organisation = {
  name: string
  url?: string
  base?: string
  people: Person[]
  note?: string
}

export type Category = {
  id: string
  number: string
  name: string
  description: string
  organisations: Organisation[]
}

export const categories: Category[] = [
  {
    id: 'creator-network',
    number: '01',
    name: 'Creator Network',
    description:
      'The people making Buddhist media, apps and gatherings now, and the creators with the largest public reach.',
    organisations: [
      {
        name: 'Buddhist Creators',
        people: [
          { name: 'Karma Phuntsok Namgyal', role: 'Convention Manager' },
          { name: 'Yash Dixit', role: 'Community' },
          { name: 'Achal Wasnik', role: 'Community' },
          { name: 'Tenzin Noryang', role: 'Finance' },
          { name: 'Tenzin Tsering', role: 'HR' },
          { name: 'Norbu Tsering', role: 'Media' },
          { name: 'The Dalai Lama', role: 'Top creator, stakeholder — 17.4M followers' },
          { name: 'Thich Tam Nguyen, Vietnam', role: 'Top creator, stakeholder — 1.83M followers' },
          { name: 'Quinthup Pema Bhutia', role: 'Top creator, stakeholder' },
        ],
        note: 'Community team, with the top creators listed as stakeholders.',
      },
      {
        name: 'WeBuddhist / OpenPecha',
        people: [
          { name: 'Tashi Tsering', role: 'Technical Lead' },
          { name: 'Tenzin Tamdin', role: 'App development' },
          { name: 'Tenzin Kunsang' },
          { name: 'Tenzin Dhakar' },
        ],
        note: 'Plus the working-group members. Same technology family as OpenPecha / Esukhia / Sherab — see 05.',
      },
      {
        name: 'Buddhist Geeks',
        url: 'https://www.buddhistgeeks.org',
        people: [
          { name: 'Vince Horn', role: 'Co-founder' },
          { name: 'Ryan Oelke', role: 'Co-founder' },
          { name: 'Emily Horn' },
        ],
      },
    ],
  },
  {
    id: 'institutions-funders',
    number: '02',
    name: 'Institutional Umbrella and Funders',
    description: 'The monastic bodies, confederations and foundations that convene and fund the field.',
    organisations: [
      {
        name: 'International Buddhist Confederation (IBC)',
        url: 'https://www.ibcworld.org',
        people: [
          { name: 'Shartse Khensur Jangchup Choeden Rinpoche', role: 'Secretary General' },
          { name: 'Abhijit Halder', role: 'Director General' },
        ],
        note: "Supported by India's Ministry of Culture.",
      },
      {
        name: 'Khyentse Foundation',
        url: 'https://khyentsefoundation.org',
        people: [
          { name: 'Dzongsar Khyentse Rinpoche', role: 'Chair' },
          { name: 'Lynn Hoberg', role: 'Executive Director, since 2024' },
        ],
      },
      {
        name: 'Shechen Monastery',
        url: 'https://shechen.org',
        people: [{ name: 'Shechen Rabjam Rinpoche', role: 'Abbot' }],
      },
      {
        name: 'Nagaloka / Nagarjuna Training Institute (NTI)',
        people: [
          { name: 'Dhammachari Lokamitra', role: 'Founder and President' },
          { name: 'Gauthama Prabhu Nagappan', role: 'Director' },
        ],
      },
      {
        name: 'International Network of Engaged Buddhists (INEB)',
        url: 'https://www.inebnetwork.org',
        people: [{ name: 'Sulak Sivaraksa', role: 'Founder' }],
      },
    ],
  },
  {
    id: 'media-publishing',
    number: '03',
    name: 'Media and Publishing',
    description: 'The journals and platforms through which the English-speaking Buddhist world reads itself.',
    organisations: [
      {
        name: 'Tricycle',
        url: 'https://tricycle.org',
        people: [
          { name: 'James Shaheen', role: 'Editor and Publisher' },
          { name: 'Helen Tworkov', role: 'Founder' },
          { name: 'Philip Glass', role: 'Chair Emeritus' },
        ],
      },
      {
        name: "Lion's Roar",
        url: 'https://www.lionsroar.com',
        people: [
          { name: 'Ben Moore', role: 'President and CEO' },
          { name: 'Andrea Miller' },
          { name: 'Rod Meade Sperry' },
          { name: 'Lilly Greenblatt' },
          { name: 'Melvin McLeod', role: 'Editor at Large' },
        ],
      },
      {
        name: 'Buddhistdoor Global',
        url: 'https://www.buddhistdoor.net',
        people: [
          { name: 'Craig Lewis', role: 'Senior Editor' },
          { name: 'Raymond Lam' },
          { name: 'Justin Whitaker' },
        ],
      },
    ],
  },
  {
    id: 'teaching-networks',
    number: '04',
    name: 'Teaching Networks',
    description: 'The lineages and retreat networks that carry practice, and the translation commons beneath them.',
    organisations: [
      {
        name: 'FPMT',
        url: 'https://fpmt.org',
        people: [
          {
            name: 'Lama Zopa Rinpoche',
            role: 'Died 2023; no direct successor, the board leads collectively',
          },
          { name: 'Roger Kunsang', role: 'Interim Executive Director' },
          { name: 'Karuna Cayton', role: 'Board Chair' },
        ],
        note: 'Foundation for the Preservation of the Mahayana Tradition.',
      },
      {
        name: 'Plum Village',
        url: 'https://plumvillage.org',
        people: [
          { name: 'Thich Nhat Hanh', role: 'Died 2022' },
          { name: 'Sister Chan Khong', role: 'Elder nun' },
          { name: 'Sister Annabel Laity' },
        ],
        note: 'Centres include Deer Park, Blue Cliff and Magnolia Grove.',
      },
      {
        name: 'Insight Meditation Society / Dharma Seed',
        url: 'https://www.dharma.org',
        base: 'Founded 1976',
        people: [
          { name: 'Sharon Salzberg', role: 'Co-founder' },
          { name: 'Joseph Goldstein', role: 'Co-founder' },
          { name: 'Jack Kornfield', role: 'Co-founder' },
        ],
      },
      {
        name: 'SuttaCentral',
        url: 'https://suttacentral.net',
        base: 'Founded 2005',
        people: [
          { name: 'Bhante Sujato', role: 'Co-founder' },
          { name: 'Rod Bucknell', role: 'Co-founder' },
          { name: 'John Kelly', role: 'Co-founder' },
          { name: 'Ajahn Brahmali' },
        ],
      },
    ],
  },
  {
    id: 'text-tech',
    number: '05',
    name: 'Text and Tech',
    description: 'The canon engineers: digitisation, OCR, open corpora and translation tooling.',
    organisations: [
      {
        name: 'BDRC',
        url: 'https://www.bdrc.io',
        people: [
          { name: 'E. Gene Smith', role: 'Founder, died 2010' },
          { name: 'Gregory Forgues', role: 'Executive Director, appointed 2026' },
        ],
        note: 'Buddhist Digital Resource Center.',
      },
      {
        name: 'OpenPecha / Esukhia / Sherab',
        url: 'https://openpecha.org',
        people: [],
        note: 'One technology family, the same team as WeBuddhist in 01 — not separate vendors.',
      },
    ],
  },
  {
    id: 'directories',
    number: '06',
    name: 'Directories',
    description: 'The maps of the map: long-running directories of Buddhist resources online.',
    organisations: [
      {
        name: 'BuddhaNet',
        url: 'https://www.buddhanet.net',
        base: 'Founded 1992',
        people: [{ name: 'Ven. Pannyavaro', role: 'Founder, 1992' }],
      },
      {
        name: 'DharmaStack',
        people: [{ name: 'Maia Duerr' }],
        note: 'Feedspot lists are used as a discovery source for this category.',
      },
    ],
  },
]
