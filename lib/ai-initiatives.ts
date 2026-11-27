export type AiInitiative = {
  number: string
  name: string
  place: string
  type: string
  status: string
  tags: string[]
  description: string
  url: string
  image?: string
}

export const aiInitiativeTypes = ["AI Dharma", "Organizations", "Research", "Robotics", "Temples"] as const

export const aiInitiatives: AiInitiative[] = [
  {
    "number": "01",
    "name": "Bhutan Central Monastic Body x BuddhaBot-Plus",
    "place": "Thimphu, Bhutan",
    "type": "Organizations",
    "status": "Open",
    "tags": [
      "BuddhaBot-Plus",
      "Monastic education",
      "Generative AI"
    ],
    "description": "Bhutan's Central Monastic Body is piloting BuddhaBot-Plus with Kyoto University and Teraverse so monks and nuns can explore Buddhist philosophy through a generative AI dialogue system.",
    "url": "https://www.kyoto-u.ac.jp/en/news/2025-03-03",
    "image": "/images/discovery/01-bhutan-central-monastic-body-x-buddhabot-plus.webp"
  },
  {
    "number": "02",
    "name": "Prajina Cultural Research Association / Mita AI",
    "place": "Taipei, Taiwan",
    "type": "AI Dharma",
    "status": "Open",
    "tags": [
      "Tibetan Buddhism",
      "Mita AI",
      "Translation"
    ],
    "description": "Prajina combines Tibetan Buddhist scholarship with AI engineering, building Mita AI, OCR, translation, and Dharma-debate tools with partners connected to the great Tibetan monasteries in South India.",
    "url": "https://prajina.org/en/",
    "image": "/images/discovery/02-prajina-cultural-research-association-mita-ai.webp"
  },
  {
    "number": "03",
    "name": "NORBU AI / International Buddhist Confederation",
    "place": "International, Global",
    "type": "Organizations",
    "status": "Open",
    "tags": [
      "Dharma chatbot",
      "Multilingual",
      "IBC"
    ],
    "description": "NORBU is a multilingual Buddhist AI assistant for Dharma learning, described as a spiritual friend and supported by the International Buddhist Confederation as global patron.",
    "url": "https://anitya.org/media/norbu-ai-revolutionary-buddhist-chatbot-for-empowering-dharma-learning/",
    "image": "/images/discovery/03-norbu-ai-international-buddhist-confederation.webp"
  },
  {
    "number": "04",
    "name": "Kinrara Metta Buddhist Society / NORBU",
    "place": "Puchong, Malaysia",
    "type": "Temples",
    "status": "Open",
    "tags": [
      "Temple adoption",
      "NORBU",
      "ChatGPT"
    ],
    "description": "Kinrara Metta Buddhist Society made NORBU available to its community as a Buddhist AI chatbot trained across Theravada, Mahayana, and Vajrayana content.",
    "url": "https://kinrarametta.org/norbu-ai-chatbot/",
    "image": "/images/discovery/04-kinrara-metta-buddhist-society-norbu.webp"
  },
  {
    "number": "05",
    "name": "Kodaiji Temple / Android Kannon Mindar",
    "place": "Kyoto, Japan",
    "type": "Robotics",
    "status": "Open",
    "tags": [
      "Robot preacher",
      "Kannon",
      "Heart Sutra"
    ],
    "description": "Kodaiji Temple in Kyoto uses Mindar, an android Kannon created with Osaka University robotics researchers, to present Heart Sutra teachings through robotics and projection mapping.",
    "url": "https://www.viewtv.be/news/2019/05/14/%E3%80%90%E3%83%8B%E3%83%A5%E3%83%BC%E3%82%B9%E3%80%91%E4%B8%96%E7%95%8C%E3%81%A7%E5%88%9D%E3%82%81%E3%81%A6%E3%81%AE%E3%83%AD%E3%83%9C%E3%83%83%E3%83%88%E8%A6%B3%E9%9F%B3%E3%81%8C%E6%9D%B1%E5%B1%B1%E3%81%AB%E3%81%A7%E3%81%8D%E3%81%9F%EF%BC%81/",
    "image": "/images/discovery/05-kodaiji-temple-android-kannon-mindar.webp"
  },
  {
    "number": "06",
    "name": "Jogyesa Temple / Gabi Robot Monk",
    "place": "Seoul, South Korea",
    "type": "Robotics",
    "status": "Open",
    "tags": [
      "Robot monk",
      "Jogye Order",
      "AI ethics"
    ],
    "description": "Jogyesa Temple and the Jogye Order introduced Gabi, a humanoid robot monk, as part of a broader effort to explore Buddhist ethics, robotics, and youth engagement.",
    "url": "https://www.buddhistdoor.net/features/the-rise-of-gabis-the-future-of-dharma-preachers-in-korean-buddhism",
    "image": "/images/discovery/06-jogyesa-temple-gabi-robot-monk.webp"
  },
  {
    "number": "07",
    "name": "Kyoto University / BuddhaBot Research",
    "place": "Kyoto, Japan",
    "type": "Research",
    "status": "Open",
    "tags": [
      "Research",
      "BuddhaBot",
      "Ethical AI"
    ],
    "description": "Kyoto University's Future of Human and Society research group develops BuddhaBot and BuddhaBot-Plus, Buddhist dialogue AI systems for ethical and doctrinal exploration.",
    "url": "https://ifohs.kyoto-u.ac.jp/en/archives/37031",
    "image": "/images/discovery/07-kyoto-university-buddhabot-research.webp"
  },
  {
    "number": "08",
    "name": "Buddharoid / Shoren-in Temple Demonstration",
    "place": "Kyoto, Japan",
    "type": "Robotics",
    "status": "By Appointment",
    "tags": [
      "Buddharoid",
      "Robot monk",
      "BuddhaBot-Plus"
    ],
    "description": "The Buddharoid project demonstrated an AI-integrated robot monk at Shoren-in Temple, combining BuddhaBot-Plus with a humanoid interface for Buddhist guidance.",
    "url": "https://ifohs.kyoto-u.ac.jp/en/archives/37637",
    "image": "/images/discovery/08-buddharoid-shoren-in-temple-demonstration.webp"
  },
  {
    "number": "09",
    "name": "Mountain View Buddhist Temple / AI Dharma Talk",
    "place": "Mountain View, CA, United States",
    "type": "Temples",
    "status": "Open",
    "tags": [
      "ChatGPT",
      "Jodo Shinshu",
      "Dharma talk"
    ],
    "description": "Mountain View Buddhist Temple, part of Buddhist Churches of America, published and reflected on a Dharma talk drafted with ChatGPT as an experiment in AI-assisted Buddhist teaching.",
    "url": "https://mvbuddhisttemple.org/chatbots-dharma-talk/",
    "image": "/images/discovery/09-mountain-view-buddhist-temple-ai-dharma-talk.webp"
  },
  {
    "number": "10",
    "name": "AI Buddha Zen",
    "place": "Tokyo, Japan",
    "type": "AI Dharma",
    "status": "Open",
    "tags": [
      "RAG",
      "Scripture citations",
      "LINE"
    ],
    "description": "AI Buddha Zen is a Buddhist AI chat service on LINE and iOS that uses retrieval-augmented generation over 10,000+ scripture verses and includes citation and safety safeguards.",
    "url": "https://buddha.aimomentz.ai/?lang=en"
  },
  {
    "number": "11",
    "name": "BDRC / Khyentse Foundation AI Datasets",
    "place": "Cambridge, MA, United States",
    "type": "Organizations",
    "status": "Open",
    "tags": [
      "Open datasets",
      "Tibetan OCR",
      "Khyentse Foundation"
    ],
    "description": "The Buddhist Digital Resource Center, with Khyentse Foundation support, is building open Tibetan Buddhist datasets, OCR models, and catalog metadata so AI systems can learn from authoritative Buddhist sources.",
    "url": "https://www.bdrc.io/blog/2026/02/28/bdrc-launches-major-initiative-to-build-open-buddhist-datasets-for-ai/",
    "image": "/images/discovery/11-bdrc-khyentse-foundation-ai-datasets.webp"
  },
  {
    "number": "12",
    "name": "Tsadra Foundation / Dharma AI Project",
    "place": "Boulder, CO, United States",
    "type": "Organizations",
    "status": "Open",
    "tags": [
      "Tibetan translation",
      "Dharmamitra",
      "Research tools"
    ],
    "description": "Tsadra Foundation is collaborating with the Berkeley Mitra team on a three-year effort to develop AI tools for Tibetan Buddhist translation and research while preserving doctrinal integrity.",
    "url": "https://www.tsadra.org/ai-tools-for-tibetan-buddhist-translation/",
    "image": "/images/discovery/12-tsadra-foundation-dharma-ai-project.webp"
  },
  {
    "number": "13",
    "name": "Dharmamitra / Berkeley Mitra",
    "place": "Berkeley, CA, United States",
    "type": "Research",
    "status": "Open",
    "tags": [
      "OCR",
      "Semantic search",
      "Machine translation"
    ],
    "description": "Dharmamitra integrates AI with classical Buddhist text databases for translation, OCR, semantic search, and digital philology across Pali, Sanskrit, Tibetan, and Buddhist Chinese.",
    "url": "https://dharmamitra.github.io/dharmamitra-guides/",
    "image": "/images/discovery/13-dharmamitra-berkeley-mitra.webp"
  },
  {
    "number": "14",
    "name": "Fo Guang Shan Institute of Humanistic Buddhism / MITRA",
    "place": "Kaohsiung, Taiwan",
    "type": "Organizations",
    "status": "Open",
    "tags": [
      "Fo Guang Shan",
      "MITRA",
      "Humanistic Buddhism"
    ],
    "description": "Fo Guang Shan Institute of Humanistic Buddhism signed an agreement with UC Berkeley's MITRA Project to develop multilingual Buddhist AI translation tools using Humanistic Buddhism corpora.",
    "url": "https://www.fgsihb.org/news-event/news/TSNews-000317/?__locale=en",
    "image": "/images/discovery/14-fo-guang-shan-institute-of-humanistic-buddhism-mitra.webp"
  },
  {
    "number": "15",
    "name": "RCTBT / AI-Powered Buddhist Reading Platform",
    "place": "Hong Kong, China",
    "type": "Research",
    "status": "Open",
    "tags": [
      "Buddhist translation",
      "Digital reading",
      "Sukhavati"
    ],
    "description": "The Research Centre for Translation of Buddhist Texts at the Hang Seng University of Hong Kong is developing an AI-powered digital reading platform for Buddhist translations.",
    "url": "https://rctbt.org/",
    "image": "/images/discovery/15-rctbt-ai-powered-buddhist-reading-platform.webp"
  },
  {
    "number": "16",
    "name": "Pecha AI Studio",
    "place": "International, Global",
    "type": "AI Dharma",
    "status": "Open",
    "tags": [
      "Tibetan texts",
      "Annotation",
      "CAT tools"
    ],
    "description": "Pecha AI Studio provides AI-powered tools for Buddhist studies, including Tibetan translation editing, annotation workflows, model evaluation, and future collation tools.",
    "url": "https://pecha.ai/",
    "image": "/images/discovery/16-pecha-ai-studio.webp"
  },
  {
    "number": "17",
    "name": "Buddhism & AI Initiative",
    "place": "International, Global",
    "type": "Organizations",
    "status": "Open",
    "tags": [
      "Field mapping",
      "Convening",
      "AI ethics"
    ],
    "description": "The Buddhism & AI Initiative maps the emerging field, convenes Buddhist-AI dialogues, and supports collaborative projects applying Buddhist wisdom to AI futures.",
    "url": "https://www.engagedbuddhists.ai/",
    "image": "/images/discovery/17-buddhism-ai-initiative.webp"
  },
  {
    "number": "18",
    "name": "Tripitaka MCP",
    "place": "Bangkok, Thailand",
    "type": "AI Dharma",
    "status": "Open",
    "tags": [
      "Pali Canon",
      "MCP",
      "SuttaCentral data"
    ],
    "description": "Tripitaka MCP makes the Pali Canon available to AI agents through MCP, enabling segment-level search, citation, translation comparison, and Pali dictionary lookup as Dhamma Dana.",
    "url": "https://tripitaka-mcp.com/",
    "image": "/images/discovery/18-tripitaka-mcp.webp"
  },
  {
    "number": "19",
    "name": "BuddhaUR / AI Buddhist Teacher",
    "place": "United States",
    "type": "AI Dharma",
    "status": "Open",
    "tags": [
      "Suttas",
      "AI teacher",
      "Citations"
    ],
    "description": "BuddhaUR is an early-Buddhist learning app with an AI teacher grounded in cited sutta passages, structured lessons, quizzes, and adaptive practice.",
    "url": "https://apps.apple.com/jp/app/buddhaur-buddhist-meditation/id6752915041?l=en-US",
    "image": "/images/discovery/19-buddhaur-ai-buddhist-teacher.webp"
  },
  {
    "number": "20",
    "name": "FoJin Buddhist Digital Text Platform",
    "place": "International, Global",
    "type": "Research",
    "status": "Open",
    "tags": [
      "RAG",
      "Knowledge graph",
      "Cross-canon"
    ],
    "description": "FoJin aggregates Buddhist digital heritage with AI Q&A, RAG citations, knowledge graphs, LLM-verified cross-canon alignment, and multi-language parallel reading.",
    "url": "https://github.com/xr843/fojin",
    "image": "/images/discovery/20-fojin-buddhist-digital-text-platform.webp"
  },
  {
    "number": "21",
    "name": "84000 / Buddhist Wisdom and AI Ethics",
    "place": "International, Global",
    "type": "Organizations",
    "status": "Open",
    "tags": [
      "AI ethics",
      "Canonical translation",
      "Human-led review"
    ],
    "description": "84000 is actively examining AI, machine translation, and Buddhist transmission, including approved AI support use cases and workshops connecting Buddhist wisdom with AI ethics.",
    "url": "https://84000.co/documentation/84000s-position-on-ai-and-the-machine-translation-of-canonical-literature",
    "image": "/images/discovery/21-84000-buddhist-wisdom-and-ai-ethics.webp"
  },
  {
    "number": "22",
    "name": "AskBuddha-AI",
    "place": "Online, Global",
    "type": "AI Dharma",
    "status": "Open",
    "tags": [
      "Reflection",
      "Mindfulness",
      "Dharma-inspired"
    ],
    "description": "AskBuddha-AI offers Dharma-inspired conversational reflection for mindfulness, compassion, and everyday questions, with clear boundaries that it is not a replacement for teachers or practice.",
    "url": "https://www.askbuddha-ai.com/",
    "image": "/images/discovery/22-askbuddha-ai.webp"
  },
  {
    "number": "23",
    "name": "Buddha Answers",
    "place": "Online, Global",
    "type": "AI Dharma",
    "status": "Open",
    "tags": [
      "Pali Canon",
      "Sutta citations",
      "Q&A"
    ],
    "description": "Buddha Answers provides AI-generated Buddhist Q&A grounded in the earliest scriptures, keeping canonical passages and citations visible so users can verify answers.",
    "url": "https://buddhaanswers.com/"
  },
  {
    "number": "24",
    "name": "Eightfold Path AI Learning",
    "place": "Online, United States",
    "type": "AI Dharma",
    "status": "Open",
    "tags": [
      "Buddhist learning",
      "AI Q&A",
      "Secular Buddhism"
    ],
    "description": "Eightfold Path combines Buddhist learning content with real-time AI questions, drawing from Secular Buddhism Podcast transcripts, books, courses, and essays.",
    "url": "https://www.eightfoldpath.com/",
    "image": "/images/discovery/24-eightfold-path-ai-learning.webp"
  },
  {
    "number": "25",
    "name": "DharmaGPT / Buddhist & Vedic Wisdom",
    "place": "Online, Global",
    "type": "AI Dharma",
    "status": "Open",
    "tags": [
      "Buddhist wisdom",
      "Scripture interpretation",
      "Spiritual AI"
    ],
    "description": "DharmaGPT is an AI spiritual assistant for questions, scripture interpretation, and daily practices across Vedic, Buddhist, and Sanatan Dharma teachings.",
    "url": "https://thedharmagpt.com/",
    "image": "/images/discovery/25-dharmagpt-buddhist-vedic-wisdom.webp"
  },
  {
    "number": "26",
    "name": "BuddhaGPT Daily Inspiration",
    "place": "Online, Global",
    "type": "AI Dharma",
    "status": "Open",
    "tags": [
      "Android",
      "Buddhist Q&A",
      "Daily inspiration"
    ],
    "description": "BuddhaGPT is an Android AI chat app for Buddhist Q&A, daily inspiration, meditation guidance, Buddhist ethics, history, and general Dharma education.",
    "url": "https://play.google.com/store/apps/details?id=com.buddhismgpt",
    "image": "/images/discovery/26-buddhagpt-daily-inspiration.webp"
  },
  {
    "number": "27",
    "name": "WeBuddhist AI Studio",
    "place": "Online, Global",
    "type": "AI Dharma",
    "status": "Open",
    "tags": [
      "Translation",
      "Annotation",
      "Training data"
    ],
    "description": "WeBuddhist AI Studio offers AI-powered Buddhist studies tools for translation, annotation, manuscript analysis, model challenge workflows, and training-data preparation.",
    "url": "https://buddhistai.tools/",
    "image": "/images/discovery/27-webuddhist-ai-studio.webp"
  },
  {
    "number": "28",
    "name": "CBETA / Digital Buddhist Texts for AI Humanities",
    "place": "Taipei, Taiwan",
    "type": "Research",
    "status": "Open",
    "tags": [
      "Chinese canon",
      "Digital humanities",
      "Text archive"
    ],
    "description": "CBETA Foundation maintains one of the largest Chinese Buddhist digital text archives, a major source base for Buddhist digital humanities and downstream AI research projects.",
    "url": "https://cbeta.org/about",
    "image": "/images/discovery/28-cbeta-digital-buddhist-texts-for-ai-humanities.webp"
  },
  {
    "number": "29",
    "name": "Gotama AI",
    "place": "Online, Global",
    "type": "AI Dharma",
    "status": "Open",
    "tags": [
      "Atthakavagga",
      "Early Buddhism",
      "Daily practice"
    ],
    "description": "Gotama is an AI companion grounded in the Atthakavagga, offering daily practice, early Buddhist verses, Pali references, and conversational reflection rooted in primary texts.",
    "url": "https://www.gotama.ai/",
    "image": "/images/discovery/29-gotama-ai.webp"
  },
  {
    "number": "30",
    "name": "Deerpark AI / AI Tripitaka",
    "place": "Online, China",
    "type": "AI Dharma",
    "status": "Open",
    "tags": [
      "Tripitaka",
      "Chinese canon",
      "GPT-4"
    ],
    "description": "Deerpark AI is an AI Tripitaka reader and chatbot for 14,000 volumes of Buddhist texts, combining classical Chinese scripture with modern-language explanations.",
    "url": "https://deerpark.ai/",
    "image": "/images/discovery/30-deerpark-ai-ai-tripitaka.webp"
  },
  {
    "number": "31",
    "name": "Sutra Listening / AI Monk",
    "place": "Online, South Korea",
    "type": "AI Dharma",
    "status": "Open",
    "tags": [
      "AI Monk",
      "Sutra audio",
      "Korean Buddhism"
    ],
    "description": "Sutra Listening is a mobile Buddhist practice app with an AI Monk, sutra listening, teachings, quizzes, prayer beads, breathing practice, and multilingual support.",
    "url": "https://apps.apple.com/us/app/sutra-listening/id6741802559",
    "image": "/images/discovery/31-sutra-listening-ai-monk.webp"
  },
  {
    "number": "32",
    "name": "KATA Tibetan Translation",
    "place": "Online, Global",
    "type": "Research",
    "status": "Open",
    "tags": [
      "Tibetan OCR",
      "Sanskrit",
      "Neural translation"
    ],
    "description": "KATA applies neural machine translation, semantic analysis, and high-precision Tibetan OCR to Tibetan, Sanskrit, and multilingual translation for Buddhist studies and classical literature.",
    "url": "https://github.com/kata-tibetan/kata-docs",
    "image": "/images/discovery/32-kata-tibetan-translation.webp"
  },
  {
    "number": "33",
    "name": "Buddai / Enlightened AI",
    "place": "Online, Global",
    "type": "AI Dharma",
    "status": "By Appointment",
    "tags": [
      "Buddhist wisdom",
      "Mindful AI",
      "Compassion"
    ],
    "description": "Buddai is a Buddhist-wisdom AI project positioning itself around mindful, compassionate, non-judgmental guidance and conscious living.",
    "url": "https://www.buddai.com/",
    "image": "/images/discovery/33-buddai-enlightened-ai.webp"
  },
  {
    "number": "34",
    "name": "Agape AI / Buddhist Guide",
    "place": "Online, Global",
    "type": "AI Dharma",
    "status": "Open",
    "tags": [
      "Multi-faith",
      "Buddhist guide",
      "Comparative religion"
    ],
    "description": "Agape AI is a multi-faith AI platform that includes a Buddhist guide alongside other traditions, with an emphasis on each tradition speaking in its own voice.",
    "url": "https://agapeai.org/",
    "image": "/images/discovery/34-agape-ai-buddhist-guide.webp"
  }
]
