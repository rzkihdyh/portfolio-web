/**
 * Content for the standalone /social page (social impact portfolio).
 * Add or edit an initiative here; the page renders whatever is in `socialEntries`.
 */
import type { SocialEntry, SocialStage } from '../types';

import interkomOpening from '../assets/social/interkom/opening.jpg';
import interkomMentoring from '../assets/social/interkom/mentoring.jpg';
import interkomGroup from '../assets/social/interkom/group.jpg';
import joinArrival from '../assets/social/journey-inspire/arrival.jpg';
import joinColoring from '../assets/social/journey-inspire/coloring.jpg';
import joinTogether from '../assets/social/journey-inspire/together.jpg';
import wcpCommittee from '../assets/social/wcp-day/committee.jpg';
import wcpTeam from '../assets/social/wcp-day/team.jpg';
import wcpStage from '../assets/social/wcp-day/stage.jpg';
import lookieHome from '../assets/social/lookie/home-test.jpg';
import lookieClinician from '../assets/social/lookie/clinician.jpg';
import lookieShowcase from '../assets/social/lookie/showcase.jpg';
import lookieCover from '../assets/projects/lookie/cover.png';
import ctrluCover from '../assets/projects/ctrl-u/cover.png';
import ctrluGame from '../assets/projects/ctrl-u/ctrl-u-1.webp';
import ctrluPlaytest from '../assets/projects/ctrl-u/ctrl-u-16.webp';

export const socialIntro = {
  eyebrow: 'Social impact · 2024 – now',
  /** `*word*` renders in the italic serif. */
  headline: 'Room for *everyone* to take part.',
  lead: 'I’m Rizki, an Information Systems student at Universitas Indonesia. Learning, playing, being understood, using technology: things many of us take for granted don’t reach everyone on the same terms. This is how I’ve tried to narrow that gap, first by showing up, then by listening, and now by building.',
};

export const socialStory = {
  title: 'Where it started',
  paragraphs: [
    'I’ve noticed it since I was small. Something that feels effortless to one person can be out of reach for another, usually for reasons that have nothing to do with them. The difference is often just access.',
    'Spending a morning with the residents of Wisma Tuna Ganda in 2024 made that real for me. Caring, I learned, isn’t feeling sorry for someone. It’s being there, getting to know people, understanding what they actually need, and making room for them to grow and take part. The rest of this page grew out of that.',
  ],
};

export const socialStages: { id: SocialStage; index: string; title: string; text: string }[] = [
  {
    id: 'show-up',
    index: '01',
    title: 'Show up',
    text: 'Give time before anything else. Workshops and visits put me in rooms with people a computer science student rarely meets.',
  },
  {
    id: 'listen',
    index: '02',
    title: 'Listen',
    text: 'Let the community name the problem. Parents, a clinician and children told us where practice at home breaks down.',
  },
  {
    id: 'build',
    index: '03',
    title: 'Build',
    text: 'Turn what I hear into tools people want to use: a game that makes privacy personal, an app that makes practice feel like play.',
  },
];

export const socialEntries: SocialEntry[] = [
  {
    id: 'interkom',
    kind: 'leadership',
    stage: 'show-up',
    title: 'InterKom: Opening Fasilkom’s Doors',
    org: 'BEM Fasilkom UI · Community Service',
    role: 'Project Officer',
    date: 'Nov 2024',
    summary:
      'Two hands-on workshops that brought digital skills out of the lecture hall: children making their first digital drawings, and around 20 canteen managers learning to design with Canva.',
    story: [
      {
        heading: 'Context',
        body: 'A computer science faculty has no shortage of digital skills. What it rarely has are occasions to share them with the people around it. InterKom (Interaksi Fasilkom) is BEM Fasilkom UI’s way of creating those occasions.',
      },
      {
        heading: 'What we did',
        body: 'I led two sessions in November 2024. In Belajar Kreativitas Digital melalui Aplikasi Paint, children worked in small groups with student mentors to make their own digital drawings, with games along the way to keep the energy up. In the second session, about 20 managers of the Fasilkom canteen learned basic graphic design in Canva, a skill they could put straight onto a menu, a price list or a post for their stall.',
      },
    ],
    contributions: [
      'Took both sessions from concept to run of show, with materials pitched at first-time users rather than students.',
      'Coordinated a committee of 10+ students across logistics, mentoring and documentation.',
      'Kept participants doing, not listening: small-group mentoring, games and hands-on tasks instead of lectures.',
      'Used the sessions to build friendlier, more personal ties between students and the people who keep the faculty running.',
    ],
    impact:
      'Digital literacy grows fastest face to face, at the learner’s pace. InterKom turned skills the faculty uses every day into something useful for people outside its lecture halls, starting with those closest to it.',
    tags: ['Community empowerment', 'Digital literacy'],
    photos: [
      { src: interkomOpening, alt: 'Two committee members opening the session in front of a slide that reads “Belajar Kreativitas Digital melalui Aplikasi Paint”', caption: 'Opening the children’s session, 9 November 2024' },
      { src: interkomMentoring, alt: 'A child drawing a colourful character in Paint on a laptop next to a student mentor', caption: 'Small-group mentoring' },
      { src: interkomGroup, alt: 'Children and the InterKom committee together in a group photo', caption: 'Participants and committee after the session' },
    ],
    links: [{ label: 'Documentation', url: 'https://drive.google.com/drive/folders/1-1pQGKxZa2suwPWYYmA7Mg1B6ohoOEn8' }],
  },
  {
    id: 'journey-inspire',
    kind: 'leadership',
    stage: 'show-up',
    title: 'Journey Inspire: A Morning at Wisma Tuna Ganda',
    subtitle: 'Akrab Mengenal Sahabat Tuna Ganda',
    org: 'SALAM UI · Social & Community',
    role: 'Vice Project Officer',
    date: '11 Nov 2024',
    summary:
      'A morning of shared activities with residents of Wisma Tuna Ganda Palsigunung, planned so that 50+ university students could meet people with multiple disabilities as friends, not as a cause.',
    story: [
      {
        heading: 'Context',
        body: 'Most students never spend time with people with multiple disabilities, so what they know is built on assumptions. Journey Inspire set out to replace those assumptions with a first-hand meeting.',
      },
      {
        heading: 'What we did',
        body: 'From 6 a.m. on 11 November 2024, more than 50 students joined the residents of Wisma Tuna Ganda in Palsigunung. The activities were simple on purpose: coloring together and accompanying residents through each part of the morning, so that the time was about being together rather than putting on a show.',
      },
    ],
    contributions: [
      'Shaped the event with the Project Officer from the first concept to the last activity.',
      'Kept every division on track during preparation and on the day.',
      'Designed the flow of the morning and managed logistics so a 3.5-hour program ran on time.',
      'Watched closely how volunteers and residents interacted, making sure the morning stayed respectful and comfortable for the residents.',
    ],
    impact:
      'It gave 50+ students a first-hand encounter with people they might otherwise only read about, and brought the residents’ community a little more visibility on campus. For me, it changed what caring means.',
    tags: ['Social awareness', 'Empathy', 'Disability inclusion'],
    photos: [
      { src: joinArrival, alt: 'Residents and volunteers gathering outside Wisma Tuna Ganda Palsigunung in the morning', caption: 'Morning at Wisma Tuna Ganda, Palsigunung' },
      { src: joinColoring, alt: 'A volunteer coloring a picture together with a young resident', caption: 'Coloring together' },
      { src: joinTogether, alt: 'Students and residents inside the wisma', caption: 'Getting to know each other' },
    ],
    links: [
      { label: 'Instagram', url: 'https://www.instagram.com/journey_inspire_' },
      { label: 'Documentation', url: 'https://drive.google.com/drive/folders/1BMCSar77Z2x-t_zk3L9YZJtRyXXZG3XE' },
    ],
  },
  {
    id: 'ctrl-u',
    kind: 'project',
    stage: 'build',
    title: 'CTRL-U: Learning Data Privacy by Playing',
    org: 'UNESCO Youth Hackathon 2026 · Team of 5',
    role: 'Research & Game Flow',
    date: 'Jun – Sep 2026',
    summary:
      'A browser game that shows young people what their everyday online habits reveal about them, so privacy becomes something personal instead of a list of rules.',
    story: [
      {
        heading: 'Why we started',
        body: 'As AI tools spread, we kept seeing people paste personal details, photos and documents into them without a second thought about where that data goes. The habit starts young. When we asked 12 friends about the digital-safety education they had growing up, 11 said they only learned about online privacy as young adults. A 2023 UNICEF study found that only 37.5% of children in Central Java, East Java and South Sulawesi had ever received it.',
      },
      {
        heading: 'The problem',
        body: 'Privacy is usually taught through lectures and leaflets. Online, the reward for sharing is instant and the risk feels far away, so the lesson rarely sticks.',
      },
      {
        heading: 'What we built',
        body: 'Players move through familiar places like home, school and a café and make the kind of choices they make online every day. Each choice builds a profile across five behaviours and ends in one of ten personas, followed by a personal “What’s next?” plan. Nobody is labelled safe or unsafe: the game shows players their own habits and lets them draw the conclusion. Around the game, we designed an AI photobooth that points out what a photo’s background gives away, and a five-step classroom format for schools.',
      },
    ],
    contributions: [
      'Led the research behind the game: peer interviews and secondary data on children’s privacy education.',
      'Designed the game flow, from scenarios and choices to how they add up to a persona and a follow-up plan.',
      'Worked in a team of five with design and technical backgrounds, translating findings into decisions both sides could build on.',
    ],
    impact:
      'CTRL-U treats privacy as a literacy, not a rulebook. It is modular, so new scenarios can be added as platforms and risks change, and it is designed to meet young people where they already are: in a game, at a photobooth, in a classroom.',
    tags: ['Digital literacy', 'Data privacy', 'Gamification'],
    video: { id: 'CQ8AhFNizXE', title: 'CTRL-U project video', cover: ctrluCover },
    photos: [
      { src: ctrluGame, alt: 'CTRL-U game screens on a laptop next to the CTRL-U wordmark', caption: 'The game at ctrl-u.id' },
      { src: ctrluPlaytest, alt: 'A tester playing CTRL-U on a laptop', caption: 'A playtest session' },
    ],
    links: [
      { label: 'Play CTRL-U', url: 'https://ctrl-u.id/' },
      { label: 'Case study', url: 'https://www.alishalistya.com/ctrl-u.html' },
      { label: 'Developer journal', url: 'https://dev.ctrl-u.id/dev-journey' },
    ],
  },
  {
    id: 'lookie',
    kind: 'project',
    stage: 'build',
    title: 'Lookie: Movement Practice That Feels Like Play',
    org: 'Apple Developer Academy @BINUS',
    role: 'Product & Project Manager, iOS Developer',
    date: 'Sep 2026 – now',
    summary:
      'An iPad drawing game for children with cerebral palsy. Kids draw by moving their hands in front of the camera, so every stroke is also upper-limb practice.',
    story: [
      {
        heading: 'Context',
        body: 'Children with cerebral palsy (CP) need regular movement practice to keep their functional abilities, and much of it has to happen at home, between therapy sessions. When we talked to parents, the hard part wasn’t knowing the exercises. It was turning repetitive practice into a habit, and seeing whether it was working.',
      },
      {
        heading: 'What we built',
        body: 'Lookie follows a child’s hand through the iPad camera with computer vision, so drawing happens through movement rather than touch. Explorative play and custom templates keep each session open-ended, and hand heatmaps and activity reports give parents and therapists a clear picture of how a child is moving over time. It is designed for children aged 10–12 with CP at MACS levels I–II.',
      },
      {
        heading: 'How we built it',
        body: 'With the people it is for. We interviewed parents, consulted a clinician, and play-tested with children at home and at World Cerebral Palsy Day 2026, then brought what we learned back into the product.',
      },
    ],
    contributions: [
      'Set product direction and ran the project timeline as Product & Project Manager.',
      'Planned and ran research with parents, a clinician and children, and turned it into features and priorities.',
      'Built parts of the iOS app alongside the engineering team.',
      'Presented Lookie at the Indonesia Graduate Showcase 2026 on behalf of the Academy.',
    ],
    impact:
      'Lookie treats children with CP as players and makers first: the drawing is theirs, and the practice happens along the way. The goal is home practice a child looks forward to, and progress a parent can actually see.',
    tags: ['Inclusive technology', 'Accessibility', 'Child-centred design'],
    video: { id: '3wiyJ9oJS1w', title: 'Lookie project video', cover: lookieCover },
    photos: [
      { src: lookieHome, alt: 'A child trying Lookie on an iPad at home with members of the team', caption: 'Play-testing at home' },
      { src: lookieClinician, alt: 'A team member showing Lookie to a clinician at a clinic', caption: 'Consulting a clinician' },
      { src: lookieShowcase, alt: 'The Lookie team holding iPads at the Indonesia Graduate Showcase 2026', caption: 'Indonesia Graduate Showcase 2026' },
    ],
    links: [
      { label: 'Instagram', url: 'https://www.instagram.com/playwithlookie/' },
      { label: 'Project page', url: '/projects/lookie/' },
    ],
  },
  {
    id: 'wcp-day',
    kind: 'project',
    stage: 'listen',
    title: 'World Cerebral Palsy Day 2026',
    subtitle: '#UniqueAndUnited',
    org: 'Volunteering',
    role: 'Event Committee Volunteer',
    date: '25 Oct 2026',
    summary:
      'Volunteered on the committee of World Cerebral Palsy Day 2026, a public day that brought children with CP, their families and supporters together under the theme #UniqueAndUnited.',
    story: [
      {
        heading: 'Context',
        body: 'Most of the time, cerebral palsy is discussed in clinics and therapy rooms. World Cerebral Palsy Day brings the community into a public space for a day, as people to celebrate rather than cases to treat.',
      },
      {
        heading: 'What I did',
        body: 'I joined the event committee as a volunteer on 25 October 2026. It also meant spending a full day around the families Lookie is built for, outside the setting of an interview or a test. The same day, our team invited children to try Lookie and heard from families we hadn’t met before.',
      },
    ],
    contributions: [
      'Supported the event committee in running the day’s program.',
      'Ran Lookie play-testing with children and families at the event.',
    ],
    impact:
      'Volunteering kept our work grounded in the community it serves, and let me see the CP community the way it sees itself: unique, and united.',
    tags: ['Volunteering', 'Disability inclusion', 'Community'],
    photos: [
      { src: wcpCommittee, alt: 'Volunteers, families and supporters in a large group photo at World Cerebral Palsy Day 2026', caption: 'World Cerebral Palsy Day 2026' },
      { src: wcpTeam, alt: 'Volunteers standing on stage in front of the World Cerebral Palsy Day 2026 screen', caption: 'With fellow volunteers' },
      { src: wcpStage, alt: 'Volunteers posing together in front of the event banner', caption: '#UniqueAndUnited' },
    ],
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
  principles: [
    {
      title: 'Start by being there',
      text: 'You can’t design for a community you’ve never spent a morning with. Time comes before tools.',
    },
    {
      title: 'Build on what people can do',
      text: 'Lookie starts from a child’s own drawing, CTRL-U from a player’s own habits. Dignity is a design decision.',
    },
    {
      title: 'Small and sincere counts',
      text: 'Contribution doesn’t have to start big. A two-hour workshop matters when it answers a real need.',
    },
  ],
};

export const socialClosing = {
  line: 'I’m early in this work, and I intend to stay in it.',
  text: 'What I’ve learned so far is that technology helps most when it’s built close to the people who will use it. I want to keep working that way: staying near communities, listening before building, and using what I know about product and data to widen who gets to learn, play and take part.',
};
