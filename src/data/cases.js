import { builds, docById, docs } from './docs'
import { projectById } from './projects'

/**
 * What a project page adds to projects.js. Every line restates the owner's own project notes
 * (anissa.framer.website and earlier versions of this site). A missing fact is left out, not filled in.
 *
 * `about` = what the project is, who it is for and its core focus, one short sentence each (builds only).
 *
 * Caps: summary one line, 12 words at most (also on the cards) · problem, approach and result two short lines each.
 * `gallery` = Framer CDN file names of extra mockups. `page` = pixel size of public/work/<id>-tall-1600.webp.
 * `screens` = more supplied screenshots, same shape as `capture` in projects.js. The capture itself opens the page.
 */
const cases = {
  stravy: {
    role: 'Webflow design and development',
    summary: 'A scheduling product site, animated with Lottie.',
    about: {
      what: 'A marketing website for Stravy, an AI scheduling assistant.',
      who: 'People who juggle appointments, meetings and tasks.',
      focus: 'Explaining the product through motion, without losing clarity.',
    },
    problem: 'Keep a heavily animated site structured and easy to maintain.',
    approach: 'Global classes and variables, custom toggles, Lottie and particle effects.',
    result: 'A responsive site, live on Webflow.',
    gallery: ['9H1kaTp2fFAVMh0eOUWbXJRVSCs.png', 'zWiuq9w82LeHB2APlcYgeQCTEME.png'],
    page: [1600, 2975],
  },
  seogorilla: {
    role: 'Website design, Webflow development and copywriting',
    summary: 'A full rebrand with Fabric, from logo to website.',
    about: {
      what: 'The website and brand of SEOGorilla, a digital marketing agency.',
      who: 'Businesses looking for help with search, social and e-commerce marketing.',
      focus: 'A bold identity that leads visitors to book a session.',
    },
    problem: 'SEOGorilla needed a credible brand presence of its own.',
    approach: 'Logo, visual identity and a custom Webflow site, made with Fabric.',
    result: 'A complete rebrand with CMS and Lottie, live on Webflow.',
    gallery: ['LUJKbwsPnrD64MYzcs1r2ggZzmw.png', 'zfihAIDlM3cvEdvc3PXtfKY7s.png'],
    page: [1600, 1288],
  },
  flowzy: {
    role: 'Webflow design and development',
    summary: 'A project management site driven by a dynamic CMS.',
    about: {
      what: 'A marketing website for Flowzy, a project management tool.',
      who: 'Teams of any size that need to stay on top of tasks and deadlines.',
      focus: 'Presenting many features in sections that are easy to browse.',
    },
    problem: 'Make a content-rich Webflow site feel dynamic on every device.',
    approach: 'Marquee, sticky cards, step lines, toggles and conditional CMS filters.',
    result: 'A responsive CMS site, live on Webflow.',
    gallery: ['VN5kr5mIJWHJ7IjFR4noxjaQOmY.png', '54QQl3UejVS4EeAv5BuZ7EYkH0.png'],
    page: [1600, 2863],
  },
  'um-hijau': {
    role: 'Team leader, front-end and IoT integration',
    summary: 'A campus garden that reports its own soil and water needs.',
    about: {
      what: 'A web dashboard for a sensor-equipped garden at Universitas Negeri Malang.',
      who: 'The people who look after the campus garden.',
      focus: 'Showing soil moisture and temperature, so plants get water when they need it.',
    },
    problem: 'Watering without live soil data wastes water.',
    approach: 'Soil and temperature sensors feed a live dashboard with watering schedules.',
    result: 'Silver Medal at Hackathon SDGs UM, with projected water savings of 30–50%.',
    gallery: ['r315tE2514bnWtqCdtlgXKBgK54.png', 'IDUWPmoAUToaYWojSfNzWB8S2f8.png'],
    page: [1600, 1988],
  },
  'gudang-backstage': {
    role: 'WordPress development, UI/UX and copywriting',
    summary: 'A rental catalogue for event sound, light and stages.',
    about: {
      what: 'A website for Backstage, an event equipment rental company in Malang.',
      who: 'Organisers of concerts, company events and stage shows.',
      focus: 'Making stages, lighting, sound and screens easy to find and request.',
    },
    problem: 'Event clients needed one place to explore and request equipment.',
    approach: 'A WordPress service catalogue the team can update on its own.',
    result: 'Live for the client at backstagemalang.id.',
    gallery: ['Bzo1ziEK0SNEkG5gjqwZA2CI4kQ.png', '2olC5dOgmFaSrgZR2minyxyaw.png'],
    page: [1600, 3425],
  },
  sidikar: {
    role: 'System analyst, UI/UX design',
    summary: 'An online shop for Malang’s Dinoyo ceramic village.',
    about: {
      what: 'A shop and tourism website for Kampung Wisata Keramik Dinoyo.',
      who: 'Ceramic makers in the village, and the buyers and tourists who visit.',
      focus: 'Helping small businesses sell beyond their usual market.',
    },
    problem: 'Marketing reached only major cities and mostly older buyers.',
    approach: 'UML scoping, a MySQL schema and a shop with online ordering.',
    result: 'Bronze Medal at the International Capstone Expo, and registered IPR.',
    gallery: ['RVpnAO3067Si2GmI6iXNTkmBGx4.png', 'HtCCsiH2dEbsyGVjdrrRvkm974M.png'],
  },
  'faculty-portals': {
    role: 'WordPress development, UI/UX and branding',
    summary: 'One system for a faculty and its four departments.',
    about: {
      what: 'The website of the Faculty of Engineering at Universitas Negeri Malang, plus four department sites.',
      who: 'Visitors looking for faculty and department information.',
      focus: 'Shared templates and navigation, so all five sites work the same way.',
    },
    problem: 'Five portals needed one consistent structure.',
    approach: 'User behaviour analysis, then standard templates and navigation.',
    result: 'Monthly visitors up 59.36%.',
    gallery: ['I5GhUx6RBtYJVfWjlMXi09KA6s.png', 'xWVP2YYTx596Ra1AkymVyoFVE.png'],
  },
  'flappy-bro': {
    role: 'Game logic, animation and leaderboard',
    summary: 'A modern take on Flappy Bird, played in the browser.',
    about: {
      what: 'A browser game inspired by Flappy Bird.',
      who: 'Anyone who enjoys a quick arcade round.',
      focus: 'Simple play, animated characters and a leaderboard to climb.',
    },
    problem: 'Rebuild a classic arcade game with clean object-oriented code.',
    approach: 'OOP game logic with character animation and obstacle mechanics.',
    result: 'A playable browser game with a leaderboard.',
    gallery: ['mEexgXcECxJUhMhvtROk3ITSos.png', 'pUc6qTVCal3AF2vu1p1dTmJmcM.png'],
  },
  'bert-sdg': {
    role: 'Thesis research',
    summary: 'Sorting research papers by the global goals they serve.',
    problem: 'SDG categories overlap in meaning, so papers are hard to sort.',
    approach: 'BERT fine-tuned with AdamW and tuned hyperparameters.',
    result: '138,784 Elsevier publications mapped to multi-label SDG categories.',
  },
  'sales-dashboard': {
    summary: 'Sales, profit and regions in one interactive view.',
    problem: 'Sales, profit and regional figures needed one shared view.',
    approach: 'Looker Studio with filters by region, province and category.',
    result: 'A live dashboard covering 4.9B in total sales.',
  },
  dysleximate: {
    summary: 'A learning platform for children with dyslexia.',
    about: {
      what: 'A prototype learning platform that teaches words with pictures, sound and spelling exercises.',
      who: 'Children with dyslexia, with progress views for parents and teachers.',
      focus: 'Reading, writing and spelling, one small step at a time.',
    },
    problem: 'Children with dyslexia need learning tools made for them.',
    approach: 'An assistive web app with a cognitive interface.',
    result: 'National finalist in the PKM-KC student creativity program.',
    screens: [
      { file: 'dysleximate/screen-2', widths: [613], size: [613, 1075], caption: 'About', alt: 'About page, with the vision, mission, core technologies and team' },
      { file: 'dysleximate/screen-3a', widths: [612], size: [612, 340], caption: 'Learning', alt: 'Learning page, with a quiz and a progress view' },
      { file: 'dysleximate/screen-3b', widths: [612], size: [612, 434], caption: 'Word recognition', alt: 'Word recognition module, with a learning mode and a mini game' },
      { file: 'dysleximate/screen-4', widths: [614], size: [614, 889], caption: 'Help', alt: 'Help page, with frequently asked questions and the privacy policy' },
      { file: 'dysleximate/screen-5', widths: [610], size: [610, 466], caption: 'Spelling exercise', alt: 'Exercise that asks for the letters of the word shown by an apple, with a sound button' },
      { file: 'dysleximate/screen-6', widths: [606], size: [606, 434], caption: 'Learning mode', alt: 'Learning mode that spells out A-P-E-L beside an apple, with a sound button' },
    ],
  },
  'diff-sdg': {
    role: 'Co-author',
    summary: 'Spotting partial updates in Elsevier’s SDG mappings.',
    problem: 'Each new mapping version meant processing everything again.',
    approach: 'A diff-based workflow that reprocesses only what changed.',
    result: 'Published and awarded at ICEEIE.',
  },
  'bi-lstm': {
    role: 'Research',
    summary: 'A model that condenses the Mahabharata.',
    problem: 'Classical stories are long and hard to summarise.',
    approach: 'An abstractive Bi-LSTM model with attention, in TensorFlow and Keras.',
    result: 'A research paper and an open Colab notebook.',
  },
  moputa: {
    summary: 'A game that helps children work through feelings.',
    about: {
      what: 'An educational game about social and emotional skills.',
      who: 'Children, especially those from broken homes.',
      focus: 'Helping them recognise and work through feelings by playing.',
    },
    problem: 'Children from broken homes face social and emotional strain.',
    approach: 'An interactive educational game about social and emotional skills.',
    result: 'Copyright certificate from the Director General of Intellectual Property.',
  },
  'associate-data-scientist': {
    summary: 'National certification in applied AI.',
    result: 'BNSP certified, credential no. 147900006.',
  },
  'database-specs': {
    role: 'System analysis',
    summary: 'Database blueprints that developers can build from.',
    approach: 'ERD mapping, third-normal-form tables, DDL/DML and migrations.',
    result: 'Structured specifications, ready for developer handoff.',
  },
  bytesize: {
    summary: 'A coding adventure for primary school children.',
    about: {
      what: 'A bite-sized learning app that teaches coding as an adventure game, in Indonesian.',
      who: 'Primary school children taking their first steps in code.',
      focus: 'Short levels, friendly characters and rewards that keep learning playful.',
    },
    approach: 'Code blocks, characters, stars and coins across 40 levels in four stages.',
  },
  'weather-liquid-glass': {
    summary: 'City weather and forecasts on liquid-glass panels.',
    about: {
      what: 'A weather app with current conditions and hourly and daily forecasts.',
      who: 'Anyone who wants a quick look at the weather in their city.',
      focus: 'Putting wind, humidity, air quality and sun times in one calm view.',
    },
    approach: 'Refractive glass surfaces and shifting gradients over live weather data.',
  },
  zineme: {
    summary: 'A daily journal that becomes a monthly digital zine.',
    about: {
      what: 'A personal journal that turns daily notes into a monthly digital zine.',
      who: 'People who want a light, creative way to keep a diary.',
      focus: 'Quick check-ins with a mood, a short note and a song.',
    },
    approach: 'Print-inspired layouts, expressive type and page-turning interactions.',
  },
  parkipin: {
    summary: 'Pin where you parked, then find your way back.',
    about: {
      what: 'A web app that remembers where you parked.',
      who: 'Drivers who use malls, offices and other large car parks.',
      focus: 'Saving the floor, pillar code or a photo, then guiding you back.',
    },
    approach: 'Saved spots with photos and landmarks, a timer and walking guidance.',
  },
  myuniguide: {
    role: 'Webflow development and UI/UX',
    summary: 'A complete UK university and study preparation toolkit.',
    about: {
      what: 'A structured UK university and study preparation toolkit.',
      who: 'International undergraduate and Master’s students and their parents.',
      focus: 'Helping families choose the right course and university with clarity.',
    },
    problem: 'International students often struggle with biased or fragmented UK study advice.',
    approach: 'Built a clean, structured Webflow CMS toolkit with intuitive navigation.',
    result: 'A responsive, live UK study preparation platform.',
    gallery: ['/projects/myuniguide-2.png'],
  },
  inspirahoms: {
    role: 'Webflow development and editorial UI',
    summary: 'Indonesian home and interior design inspiration platform.',
    about: {
      what: 'An Indonesian home and interior design inspiration platform.',
      who: 'Homeowners and architecture enthusiasts looking for facade and layout ideas.',
      focus: 'Showcasing home tours and interior concepts in a clean visual layout.',
    },
    problem: 'Presenting rich architectural photography without cluttering the browsing experience.',
    approach: 'Designed a responsive Webflow CMS gallery with editorial typography.',
    result: 'A live inspiration platform for Indonesian home design.',
    gallery: ['/projects/inspirahoms-2.png', '/projects/inspirahoms-3.png'],
  },
  flowa: {
    role: 'Webflow development and animations',
    summary: 'Direct-to-consumer fulfillment and global logistics platform.',
    about: {
      what: 'A China-based direct-to-consumer fulfillment and global logistics platform.',
      who: 'E-commerce brands manufacturing in China and shipping worldwide.',
      focus: 'Communicating 4–7 day global shipping speed with clear visual hierarchy.',
    },
    problem: 'Complex logistics workflows needed to feel simple and trustworthy to brands.',
    approach: 'Built a modern Webflow site with smooth animations and clear service breakdowns.',
    result: 'A live global logistics platform.',
    gallery: ['/projects/flowa-2.png'],
  },
  trueshepherd: {
    role: 'Webflow development and CMS',
    summary: 'Nonprofit platform for sustainable community programs.',
    about: {
      what: 'A Christian nonprofit organization website for True Shepherd Foundation.',
      who: 'Donors, volunteers, and communities supported by charitable initiatives.',
      focus: 'Highlighting sustainable programs that help end the cycle of poverty.',
    },
    problem: 'Communicating impact and mission clearly while making it easy to get involved.',
    approach: 'Built an accessible, responsive Webflow CMS site with clear storytelling.',
    result: 'A live nonprofit platform.',
    gallery: ['/projects/trueshepherd-2.png'],
  },
  maxanit: {
    role: 'Webflow development and UI/UX',
    summary: 'German part-time online IT training academy.',
    about: {
      what: 'An online IT training academy offering IT security, SAP, and project management.',
      who: 'Professionals in Germany seeking flexible part-time IT upskilling.',
      focus: 'Guiding learners from course discovery to career placement via Cyber Match.',
    },
    problem: 'Making technical curriculum and career paths easy to scan on any device.',
    approach: 'Structured a responsive Webflow CMS site with clear course modules.',
    result: 'A live EdTech platform for Maxanit Academy.',
    gallery: ['/projects/maxanit-2.png'],
  },
  hypertide: {
    role: 'Webflow development and SaaS UI',
    summary: 'Automated cold email infrastructure for Google and Azure.',
    about: {
      what: 'An automated cold email infrastructure platform.',
      who: 'Growth teams and agencies scaling outbound email deliverability.',
      focus: 'Explaining automated DNS/warmup provisioning and sequencer integration.',
    },
    problem: 'Technical email infrastructure concepts can overwhelm non-technical buyers.',
    approach: 'Crafted a crisp SaaS Webflow site with clean UI visuals and motion.',
    result: 'A live SaaS marketing platform.',
    gallery: ['/projects/hypertide-2.png'],
  },
  stratbox: {
    role: 'Webflow development and interactive motion',
    summary: 'Strategy execution software that turns decks into playbooks.',
    about: {
      what: 'An intelligent strategy execution software platform.',
      who: 'COOs, chiefs of staff, and PMO leads tracking company-wide initiatives.',
      focus: 'Showing real-time progress and slip alerts without chasing status updates.',
    },
    problem: 'Translating executive strategy workflows into a compelling product story.',
    approach: 'Built a high-contrast SaaS Webflow site with interactive motion.',
    result: 'A live SaaS platform for Stratbox.',
    gallery: ['/projects/stratbox-2.png'],
  },
  wordflow: {
    role: 'Webflow development and AI SaaS UI',
    summary: 'AI search visibility platform for APAC brands.',
    about: {
      what: 'An AI SEO and search intelligence platform for APAC brands.',
      who: 'Marketing teams tracking how ChatGPT, Gemini, and Perplexity describe their brand.',
      focus: 'Visualizing AI engine visibility and competitor benchmarks.',
    },
    problem: 'New AI search metrics needed an intuitive, modern presentation.',
    approach: 'Designed and built a responsive Webflow site with clean data visuals.',
    result: 'A live AI search intelligence platform.',
    gallery: ['/projects/wordflow-2.png'],
  },
  thinkraven: {
    role: 'Webflow development and creative UI',
    summary: 'Full-funnel marketing and creative agency website.',
    about: {
      what: 'A full-funnel marketing and creative agency website for ThinkRaven.',
      who: 'Consumer brands looking for strategy, video, photography, and ads.',
      focus: 'Showcasing creative production work with bold editorial pacing.',
    },
    problem: 'Balancing rich creative media with fast page loads and clean navigation.',
    approach: 'Built a responsive Webflow CMS agency showcase.',
    result: 'A live agency website for ThinkRaven.',
    gallery: ['/projects/thinkraven-2.png'],
  },
  'the-visual-folk': {
    role: 'Framer development and creative UI',
    summary: 'Brand storytelling and video production studio website.',
    about: {
      what: 'A brand storytelling and video production studio website.',
      who: 'Brands looking for video production, creative direction, and storytelling.',
      focus: 'Showcasing video reels, client logos, and discovery call booking.',
    },
    problem: 'Presenting video production work with bold editorial pacing and smooth motion.',
    approach: 'Built a responsive Framer showcase with clean typography and visual hierarchy.',
    result: 'A live studio website on Framer.',
    gallery: ['/projects/the-visual-folk-2.png'],
  },
}

/** Builds open a project page, written work opens the reader. */
export const projectPath = ({ id }) => `/${docById.has(id) ? 'docs' : 'projects'}/${id}`

export const summaryOf = ({ id }) => cases[id]?.summary

export function getCase(slug) {
  const project = projectById.get(slug)
  if (!project) return null
  const list = docById.has(slug) ? docs.map((d) => d.project) : builds
  const next = list[(list.indexOf(project) + 1) % list.length]
  return { project, next, ...cases[slug] }
}
