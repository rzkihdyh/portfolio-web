/**
 * Content for the standalone social impact site: /social and /social/<id>/.
 * Each entry becomes one tile in the photo grid and one full article page.
 */
import type { NavOptions, SocialEntry, SocialJourneyStep, SocialPhoto, SocialQuote } from '../types';

import ikCover from '../assets/social/interkom/cover.jpg';
import ikOpening from '../assets/social/interkom/opening.jpg';
import ikTeaching from '../assets/social/interkom/teaching.jpg';
import ikCircle from '../assets/social/interkom/circle.jpg';
import ikPairs from '../assets/social/interkom/pairs.jpg';
import ikMentoring from '../assets/social/interkom/mentoring.jpg';
import ikGames from '../assets/social/interkom/games.jpg';
import ikWinners from '../assets/social/interkom/winners.jpg';
import ikGroup from '../assets/social/interkom/group.jpg';

import joinCover from '../assets/social/journey-inspire/cover.jpg';
import joinArrival from '../assets/social/journey-inspire/arrival.jpg';
import joinBall from '../assets/social/journey-inspire/ball.jpg';
import joinHighfive from '../assets/social/journey-inspire/highfive.jpg';
import joinColoring from '../assets/social/journey-inspire/coloring.jpg';
import joinTable from '../assets/social/journey-inspire/table.jpg';
import joinGroup from '../assets/social/journey-inspire/group.jpg';
import joinSelfie from '../assets/social/journey-inspire/selfie.jpg';

import ctrluCover from '../assets/projects/ctrl-u/cover.png';
import ctrluGame from '../assets/projects/ctrl-u/ctrl-u-1.webp';
import ctrluPersonas from '../assets/projects/ctrl-u/ctrl-u-6.webp';
import ctrluPlaytest from '../assets/projects/ctrl-u/ctrl-u-16.webp';
import ctrluBooth from '../assets/projects/ctrl-u/ctrl-u-12.webp';

import lookieCover from '../assets/projects/lookie/cover.png';
import lookieHome from '../assets/social/lookie/home-test.jpg';
import lookieWall from '../assets/social/lookie/practice-wall.jpg';
import lookieFamily from '../assets/social/lookie/family.jpg';
import lookieClinician from '../assets/social/lookie/clinician.jpg';
import lookieClinicTeam from '../assets/social/lookie/clinic-team.jpg';
import lookieDrawing from '../assets/social/lookie/drawing.jpg';
import lookieShowcase from '../assets/social/lookie/showcase.jpg';
import lookieBooth from '../assets/social/lookie/booth.jpg';

import wcpCommittee from '../assets/social/wcp-day/committee.jpg';
import wcpTeam from '../assets/social/wcp-day/team.jpg';
import wcpStage from '../assets/social/wcp-day/stage.jpg';
import wcpSelfie from '../assets/social/wcp-day/selfie.jpg';

/** Header used on every page of the social site. On article pages, section links point back to /social. */
export function socialNav(onIndex: boolean): NavOptions {
  const base = onIndex ? '' : '/social';
  return {
    brandSuffix: 'social',
    brandHref: onIndex ? '#top' : '/social',
    links: [
      { label: 'Story', href: `${base}#story`, id: onIndex ? 'story' : undefined },
      { label: 'Work', href: `${base}#work`, id: onIndex ? 'work' : undefined },
      { label: 'Beliefs', href: `${base}#beliefs`, id: onIndex ? 'beliefs' : undefined },
    ],
    cta: { label: 'Main portfolio', href: '/', arrow: '↖' },
  };
}

export const socialIntro = {
  /** `*word*` renders in the italic serif. */
  headline: 'Room for *everyone* to take part.',
  lead: 'I’m Rizki, an Information Systems student at Universitas Indonesia. Learning, playing, being understood, using technology: things many of us take for granted don’t reach everyone on the same terms. This is how I’ve tried to ==narrow that gap==, first by showing up, then by listening, and now by building.',
};

export const socialStory = {
  title: 'Where it started',
  paragraphs: [
    'I’ve noticed it since I was small. Something that feels effortless to one person can be out of reach for another, usually for reasons that have nothing to do with them. The difference is often just ==access==.',
    'Spending a morning with the residents of Wisma Tuna Ganda in 2024 made that real for me. Caring, I learned, ==isn’t feeling sorry for someone==. It’s being there, getting to know people, understanding what they actually need, and making room for them to grow and take part. The rest of this site grew out of that.',
  ],
};

/** The line between the story and the work on /social. */
export const socialQuote: SocialQuote = {
  text: 'Do your little bit of good where you are; it’s those little bits of good put together that overwhelm the world.',
  by: 'Desmond Tutu',
  note: 'attributed',
};

/** "My journey": how the work grew, step by step. Text supports `==highlight==`. */
export const socialJourney: SocialJourneyStep[] = [
  {
    period: '2024',
    role: 'Staff, Community Service',
    org: 'BEM Fasilkom UI · Pengabdian Masyarakat',
    text: 'My first year of community work. I learned that serving a community starts with practical things: planning carefully, coordinating people, and showing up. By November I was ==leading InterKom==, two workshops that brought digital skills to children and to the faculty’s canteen managers.',
    stories: ['interkom'],
  },
  {
    period: '2024',
    role: 'Staff, Social & Community',
    org: 'SALAM UI · Sosial Masyarakat',
    text: 'Alongside BEM, SALAM UI took me beyond the faculty, to communities I had never met. As Vice Project Officer of Journey Inspire, I helped bring 50+ students to Wisma Tuna Ganda, and came back with ==a different idea of what caring means==.',
    stories: ['journey-inspire'],
  },
  {
    period: 'Mar – Dec 2026',
    role: 'Product & iOS Developer',
    org: 'Apple Developer Academy @BINUS',
    text: 'At the Academy I moved ==from volunteering to building==. Lookie, an inclusive drawing game for children with cerebral palsy, started with parents, a clinician and children, and kept me close to the CP community, including as a volunteer at World Cerebral Palsy Day. In the same year, CTRL-U brought that instinct to data privacy for young people.',
    stories: ['lookie', 'wcp-day', 'ctrl-u'],
  },
];

export const socialJourneyCoda = 'Show up, listen, then build.';

const photo = (src: SocialPhoto['src'], alt: string, caption?: string, position?: string): SocialPhoto => ({
  src,
  alt,
  caption,
  position,
});

export const socialEntries: SocialEntry[] = [
  {
    id: 'interkom',
    name: 'InterKom',
    tile: 'half',
    title: 'InterKom: Opening Fasilkom’s Doors',
    hook: 'Two workshops that took digital skills out of the lecture hall.',
    org: 'BEM Fasilkom UI · Community Service',
    role: 'Project Officer',
    date: 'Nov 2024',
    summary:
      'Two hands-on workshops that brought people from around Fasilkom into its classrooms: children making their own digital drawings, and the faculty’s canteen managers learning to design with Canva.',
    cover: photo(ikCover, 'Children showing their Paint drawings on laptops next to two student mentors'),
    facts: [
      { label: 'Role', value: 'Project Officer, both sessions' },
      { label: 'When', value: 'November 2024' },
      { label: 'Who took part', value: 'Children, and about 20 canteen managers' },
      { label: 'Team', value: '10+ student committee' },
    ],
    sections: [
      {
        heading: 'Why InterKom',
        body: [
          'A computer science faculty runs on digital skills, yet the people around it rarely get a share of them. InterKom (Interaksi Fasilkom) is BEM Fasilkom UI’s answer: small, practical sessions where students teach what they know to the people closest to the faculty.',
        ],
      },
      {
        heading: 'A drawing class for children',
        body: [
          'The first session, Belajar Kreativitas Digital melalui Aplikasi Paint, ran on 9 November 2024. We kept the talking short and the doing long. After a quick demo at the front, the children split into small groups, each with its own student mentors and laptops, and spent most of the session drawing.',
          'Games between rounds kept the energy up, and the session ended the way a drawing class should: with everyone holding up their work, and a few small prizes.',
        ],
        photos: [
          photo(ikTeaching, 'A student demonstrating Paint at the front of the room', 'A short demo, then straight to the laptops', '50% 30%'),
          photo(ikPairs, 'A mentor sitting on the floor with children around a laptop'),
          photo(ikMentoring, 'A child drawing a colourful character in Paint next to a mentor'),
        ],
      },
      {
        heading: 'Learning by playing',
        body: [
          'We treated attention as something to earn. Ice-breakers, a pen game and a closing announcement of winners turned a class into something the children wanted to stay for.',
        ],
        photos: [
          photo(ikCircle, 'Mentors chatting with a circle of children sitting on the floor'),
          photo(ikGames, 'A child taking part in a pen game at the front of the room', 'The pen game', '50% 35%'),
          photo(ikWinners, 'Two mentors standing with children holding their prizes', 'Announcing the winners'),
        ],
      },
      {
        heading: 'Canva for the canteen',
        body: [
          'The second session, also in November, was for about 20 managers of the Fasilkom canteen. The goal was practical: basic graphic design in Canva, the kind of skill that goes straight onto a menu, a price list or a promotion for their stall.',
          'It was also a chance for students to meet the people who feed them every day as teachers and learners, not just across a counter.',
        ],
      },
    ],
    contributions: [
      'Led both sessions as Project Officer, from concept to run of show.',
      'Pitched the material at first-time users: short demos, small groups, lots of hands-on time.',
      'Coordinated a committee of 10+ students across logistics, mentoring and documentation.',
      'Built in games and small rewards so participants stayed engaged from start to finish.',
    ],
    impact:
      '==Digital literacy grows fastest face to face==, at the learner’s pace. InterKom made the faculty’s everyday skills useful to people outside its lecture halls, and made students and the people who keep the faculty running a little more familiar to each other.',
    tags: ['Community empowerment', 'Digital literacy'],
    quote: {
      text: 'Every person a teacher, every home a school.',
      by: 'Ki Hajar Dewantara',
      note: 'Setiap orang menjadi guru, setiap rumah menjadi sekolah',
    },
    gallery: [photo(ikOpening, 'Two committee members opening the session in front of the title slide'), photo(ikGroup, 'Children and the committee in a group photo after the session')],
  },
  {
    id: 'journey-inspire',
    name: 'Journey Inspire',
    tile: 'half',
    title: 'Journey Inspire: A Morning at Wisma Tuna Ganda',
    subtitle: 'Akrab Mengenal Sahabat Tuna Ganda',
    hook: 'A morning with residents of Wisma Tuna Ganda, as friends, not a cause.',
    org: 'SALAM UI · Social & Community',
    role: 'Vice Project Officer',
    date: '11 Nov 2024',
    summary:
      'On a Monday morning in November 2024, more than 50 university students spent time with the residents of Wisma Tuna Ganda Palsigunung, a social care home for people with multiple disabilities. I helped lead it as Vice Project Officer.',
    cover: photo(joinCover, 'Students and residents raising their hands together in front of the Wisma Tuna Ganda sign'),
    facts: [
      { label: 'Role', value: 'Vice Project Officer' },
      { label: 'When', value: 'Mon 11 Nov 2024, 06.00 – 09.30' },
      { label: 'Where', value: 'Wisma Tuna Ganda, Palsigunung' },
      { label: 'Who took part', value: '50+ students' },
    ],
    sections: [
      {
        heading: 'Why we went',
        body: [
          'Most students never spend time with people with multiple disabilities, so what they know is built on assumptions. Journey Inspire was built around one idea: meet first. Get to know the residents as people before forming any opinion about their lives.',
        ],
      },
      {
        heading: 'The morning',
        body: [
          'We arrived at six and started outside, in the yard, with residents and volunteers mixing in small groups. The activities were deliberately simple: tossing a ball, playing hand games, and later coloring together at the activity tables indoors.',
          'Simple was the point. Nobody needed to perform; the morning was about sharing time, at the residents’ pace.',
        ],
        photos: [
          photo(joinArrival, 'Residents and volunteers gathering in the yard early in the morning', 'Starting outside, just after six'),
          photo(joinBall, 'Volunteers and residents laughing together while playing with a ball'),
          photo(joinHighfive, 'A volunteer and a resident playing a hand game'),
        ],
      },
      {
        heading: 'Around the table',
        body: [
          'Indoors, the pace slowed down. Volunteers sat with residents one to one, coloring, talking and following their lead.',
        ],
        photos: [
          photo(joinColoring, 'A volunteer coloring a picture together with a young resident'),
          photo(joinTable, 'Two volunteers smiling with a resident at an activity table'),
        ],
      },
      {
        heading: 'Behind the scenes',
        body: [
          'I was involved from the first concept. With the Project Officer, I shaped the plan, kept every division on track, built the flow of the morning, and handled the logistics that let more than 50 visitors move through a care home without getting in its way. On the day, I kept a close eye on how volunteers and residents were interacting, so that the morning stayed respectful and comfortable for the people who live there.',
        ],
        photos: [photo(joinGroup, 'Students and residents in a group photo in front of the wisma', 'Everyone, at the end of the morning')],
      },
    ],
    contributions: [
      'Shaped the event with the Project Officer from the first concept to the last activity.',
      'Kept every division on track during preparation and on the day.',
      'Designed the flow of a 3.5-hour morning and managed its logistics.',
      'Watched over volunteer–resident interaction to keep it respectful and comfortable for residents.',
    ],
    impact:
      'For 50+ students, people with multiple disabilities ==stopped being an abstract category==. For me, the morning changed what caring means: less about feeling sorry for someone, more about being present and making room for them to take part.',
    tags: ['Social awareness', 'Empathy', 'Disability inclusion'],
    quote: { text: 'Alone we can do so little; together we can do so much.', by: 'Helen Keller' },
    gallery: [photo(joinSelfie, 'A group selfie of volunteers and residents')],
    links: [
      { label: 'Instagram', url: 'https://www.instagram.com/journey_inspire_' },
    ],
  },
  {
    id: 'ctrl-u',
    name: 'CTRL-U',
    tile: 'third',
    title: 'CTRL-U: Learning Data Privacy by Playing',
    hook: 'A game that shows young people what their online habits give away.',
    org: 'UNESCO Youth Hackathon 2026 · Team of 5',
    role: 'Research & Game Flow',
    date: 'Jun – Sep 2026',
    summary:
      'A browser game built for the UNESCO Youth Hackathon 2026 that turns data privacy from a list of rules into something personal: your own habits, played back to you.',
    cover: photo(ctrluCover, 'The CTRL-U wordmark next to an illustration of the game', undefined, '68% 50%'),
    facts: [
      { label: 'Role', value: 'Research & game flow' },
      { label: 'When', value: 'June – September 2026' },
      { label: 'Team', value: '5 people, design and tech' },
      { label: 'Play', value: 'ctrl-u.id (desktop)' },
    ],
    video: { id: 'CQ8AhFNizXE', title: 'CTRL-U project video', cover: ctrluCover },
    sections: [
      {
        heading: 'Where it started',
        body: [
          'As AI tools spread, we kept seeing people paste personal details, photos and documents into them without a second thought about where that data goes. The habit starts young.',
          'When we asked 12 friends about the digital-safety education they had growing up, 11 said they only learned about online privacy as young adults. A 2023 UNICEF study found that only 37.5% of children in Central Java, East Java and South Sulawesi had ever received it.',
        ],
      },
      {
        heading: 'Why the lessons don’t stick',
        body: [
          'Online, the reward for sharing is instant and the risk feels far away. And privacy is usually taught through lectures and leaflets, while young people experience the internet as something interactive and personal. We wanted the lesson to feel the same way.',
        ],
      },
      {
        heading: 'What we built',
        body: [
          'Players move through familiar places like home, school and a café, making the kind of choices they make online every day. Each choice builds a profile across five behaviours, and the strongest two decide one of ten personas, followed by a personal “What’s next?” plan.',
          'Nobody is labelled safe or unsafe. The game holds up a mirror and lets players draw their own conclusion, the same pull that makes people finish a personality quiz.',
        ],
        photos: [
          photo(ctrluGame, 'CTRL-U game screens on a laptop'),
          photo(ctrluPersonas, 'Diagram: five behaviours become missions, and the top two decide the persona', 'How choices turn into a persona'),
          photo(ctrluPlaytest, 'A tester playing CTRL-U on a laptop', 'A playtest session'),
        ],
      },
      {
        heading: 'Beyond the screen',
        body: [
          'We designed CTRL-U as an ecosystem, not a single game. An AI-vision photobooth shows visitors what the background of a photo gives away before they decide whether to share it, and a five-step classroom format (play, decide, reflect, workshop, discuss) brings the game into schools. Because the game is modular, new scenarios can be added as platforms and risks change.',
        ],
        photos: [photo(ctrluBooth, 'Photobooth flow: take a photo, see what it reveals, decide whether to share', 'The photobooth concept')],
      },
    ],
    contributions: [
      'Led the research behind the game: peer interviews and secondary data on children’s privacy education.',
      'Designed the game flow, from scenarios and choices to how they add up to a persona and a follow-up plan.',
      'Turned research findings into decisions a mixed design and technical team could build on.',
    ],
    impact:
      'CTRL-U treats privacy as ==a literacy, not a rulebook==. Instead of warning young people, it shows them their own habits and gives them a next step, in a format they already enjoy.',
    tags: ['Digital literacy', 'Data privacy', 'Gamification'],
    credits: 'Game visuals by the CTRL-U team, first published in Alisha Listya’s case study.',
    links: [
      { label: 'Play CTRL-U', url: 'https://ctrl-u.id/' },
      { label: 'Case study', url: 'https://www.alishalistya.com/ctrl-u.html' },
      { label: 'Developer journal', url: 'https://dev.ctrl-u.id/dev-journey' },
    ],
  },
  {
    id: 'lookie',
    name: 'Lookie',
    tile: 'twothird',
    title: 'Lookie: Movement Practice That Feels Like Play',
    hook: 'Practice for children with CP that feels like drawing, not homework.',
    org: 'Apple Developer Academy @BINUS',
    role: 'Product & Project Manager, iOS Developer',
    date: 'Sep 2026 – now',
    summary:
      'An iPad drawing game for children with cerebral palsy. Kids paint by moving their hands in front of the camera, so every stroke is also upper-limb practice.',
    cover: photo(lookieHome, 'A child trying Lookie on an iPad at home with members of the team'),
    facts: [
      { label: 'Role', value: 'Product & Project Manager, iOS Developer' },
      { label: 'When', value: 'September 2026 – now' },
      { label: 'Designed for', value: 'Children 10–12 with CP, MACS I–II' },
      { label: 'Built with', value: 'Parents, a clinician and children' },
    ],
    video: { id: '3wiyJ9oJS1w', title: 'Lookie project video', cover: lookieCover },
    sections: [
      {
        heading: 'The problem at home',
        body: [
          'Children with cerebral palsy (CP) need regular movement practice to keep their functional abilities, and much of it happens at home, between therapy sessions.',
          'The parents we spoke with knew the exercises well. The hard part was keeping a child motivated through the same movements day after day, and knowing whether any of it was working.',
        ],
        photos: [photo(lookieWall, 'A child practising reaching movements on a wall of rings and handles at home', 'A practice corner at home')],
      },
      {
        heading: 'Listening first',
        body: [
          'We built Lookie with the people it is for. We interviewed parents in their homes, consulted a clinician to check our approach, and play-tested with children, at home and later at World Cerebral Palsy Day 2026.',
        ],
        photos: [
          photo(lookieFamily, 'The team sitting with a family in their living room'),
          photo(lookieClinician, 'A team member showing Lookie to a clinician'),
          photo(lookieClinicTeam, 'The team with clinicians after a consultation'),
        ],
      },
      {
        heading: 'What we built',
        body: [
          'Lookie follows a child’s hand through the iPad camera with computer vision, so drawing happens through movement rather than touch. Explorative play and custom templates keep each session open-ended.',
          'For the adults, hand heatmaps and activity reports turn a drawing session into something they can read: how a child moved, how much, and how that changes over time.',
        ],
        photos: [photo(lookieDrawing, 'A child painting on the iPad screen by moving a hand in the air', 'Drawing through movement', '50% 80%')],
      },
      {
        heading: 'Sharing it',
        body: [
          'We presented Lookie at the Indonesia Graduate Showcase 2026, representing the Apple Developer Academy, and explained its approach and impact to stakeholders and the public.',
        ],
        photos: [
          photo(lookieShowcase, 'The Lookie team holding iPads at the Indonesia Graduate Showcase 2026'),
          photo(lookieBooth, 'The Lookie team at their showcase booth', undefined, '50% 60%'),
        ],
      },
    ],
    contributions: [
      'Set product direction and ran the project timeline as Product & Project Manager.',
      'Planned and ran research with parents, a clinician and children, and turned it into features and priorities.',
      'Built parts of the iOS app alongside the engineering team.',
      'Presented Lookie at the Indonesia Graduate Showcase 2026.',
    ],
    impact:
      'Lookie treats children with CP as ==players and makers first==: the drawing is theirs, and the practice happens along the way. The goal is home practice a child looks forward to, and progress a parent can actually see.',
    tags: ['Inclusive technology', 'Accessibility', 'Child-centred design'],
    quote: { text: 'Nothing about us without us.', by: 'Disability rights movement' },
    links: [
      { label: 'Instagram', url: 'https://www.instagram.com/playwithlookie/' },
      { label: 'Product page', url: '/projects/lookie/' },
    ],
  },
  {
    id: 'wcp-day',
    name: 'World CP Day',
    tile: 'full',
    title: 'World Cerebral Palsy Day 2026',
    subtitle: '#UniqueAndUnited',
    hook: 'A day volunteering with the community Lookie is built for.',
    org: 'Volunteering',
    role: 'Event Committee Volunteer',
    date: '25 Oct 2026',
    summary:
      'I volunteered on the committee of World Cerebral Palsy Day 2026, a public celebration that brought children with CP, their families and supporters together under the theme #UniqueAndUnited.',
    cover: photo(
      wcpCommittee,
      'Volunteers, families and supporters in a large group photo at World Cerebral Palsy Day 2026',
      undefined,
      '50% 78%',
    ),
    facts: [
      { label: 'Role', value: 'Event committee volunteer' },
      { label: 'When', value: 'Sun 25 Oct 2026' },
      { label: 'Theme', value: '#UniqueAndUnited' },
    ],
    sections: [
      {
        heading: 'A public day for the CP community',
        body: [
          'Most of the time, cerebral palsy is discussed in clinics and therapy rooms. World Cerebral Palsy Day brings the community into a public space for a day, as people to celebrate rather than cases to treat.',
        ],
      },
      {
        heading: 'Why I was there',
        body: [
          'I joined the event committee as a volunteer and helped the day run. It also meant spending a full day around the families Lookie is built for, outside the setting of an interview or a test.',
          'The same day, our team invited children to try Lookie and heard from families we hadn’t met before.',
        ],
        photos: [
          photo(wcpTeam, 'Volunteers standing on stage in front of the World Cerebral Palsy Day 2026 screen'),
          photo(wcpStage, 'Volunteers posing together in front of the event banner'),
          photo(wcpSelfie, 'A selfie of volunteers with the event stage behind them'),
        ],
      },
    ],
    contributions: [
      'Supported the event committee in running the day’s program.',
      'Ran Lookie play-testing with children and families at the event.',
    ],
    impact:
      'Volunteering kept our work grounded in the community it serves, and let me see the CP community the way it sees itself: ==unique, and united==.',
    tags: ['Volunteering', 'Disability inclusion', 'Community'],
  },
];

/** Other work with a social angle, linked to its project page on the main site. */
export const socialAlso = [
  {
    title: 'SIPORA',
    text: 'A reporting and aspiration platform that gives students at SMP Desa Putera a safe, structured place to report bullying and ask for support.',
    href: '/projects/sipora/',
  },
  {
    title: 'GuardianEye',
    text: 'A real-time response system against sexual harassment on commuter trains. National finalist at GEMASTIK XIX, recognised by PT KAI Commuter.',
    href: '/projects/guardianeye/',
  },
];

export const socialBeliefs = {
  quote: 'Caring isn’t feeling sorry for someone. It’s showing up, getting to know them, and making room for them to take part.',
};

export const socialClosing = {
  instagram: { handle: '@rizkilaeli_', url: 'https://www.instagram.com/rizkilaeli_/' },
  line: 'I’m early in this work, and I intend to stay in it.',
  text: 'What I’ve learned so far is that technology helps most when it’s built close to the people who will use it. I want to keep working that way: staying near communities, ==listening before building==, and using what I know about product and data to widen who gets to learn, play and take part.',
};
