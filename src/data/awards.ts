export type AwardType = 'scholarship' | 'competition';

export interface Award {
  type: AwardType;
  title: string;
  organization: string;
  /** Display date, e.g. "Nov 2026". */
  date: string;
  description: string;
  /** Optional internal or external link, e.g. the related project. */
  link?: { label: string; href: string };
}

export const AWARD_FILTERS: { value: AwardType; label: string }[] = [
  { value: 'scholarship', label: 'Scholarships' },
  { value: 'competition', label: 'Competitions' },
];

export const awards: Award[] = [
  {
    type: 'competition',
    title: 'National Finalist, GEMASTIK XIX 2026 · Smart City',
    organization: 'Kementerian Pendidikan Tinggi, Sains, dan Teknologi',
    date: 'Nov 2026',
    description:
      'Reached the national finals of Indonesia’s ICT competition for university students with GuardianEye, an AI-powered commuter safety system recognized by PT KCI (KAI Commuter).',
    link: { label: 'See GuardianEye', href: '/projects/guardianeye/' },
  },
  {
    type: 'competition',
    title: 'Finalist, Gunadarma Code Week 2.0 National Hackathon',
    organization: 'GDG on Campus Gunadarma University',
    date: 'Jun 2026',
    description: 'Reached the finals of a national hackathon by building a working solution under tight time constraints.',
  },
  {
    type: 'competition',
    title: '1st Runner-Up, RiseImpact Management Case Competition',
    organization: 'RiseIT Consulting',
    date: 'May 2026',
    description: 'Placed 2nd in a management consulting case competition with a structured business recommendation for a real-world case.',
  },
  {
    type: 'scholarship',
    title: 'LPDP Beasiswa Indonesia Bangkit (BIB) Awardee',
    organization: 'Ministry of Religious Affairs & LPDP, Ministry of Finance',
    date: 'Aug 2023',
    description:
      'A fully funded national scholarship for my undergraduate study at the Faculty of Computer Science, Universitas Indonesia (2023–2027), awarded for academic excellence and leadership potential.',
  },
  {
    type: 'competition',
    title: 'Most Collaborative Project, KIHAJAR STEM 2022',
    organization: 'Pusat Data dan Teknologi Informasi (Pusdatin)',
    date: 'Nov 2022',
    description:
      'Won for Sahabat Netra, a satellite-free indoor navigation prototype for visually impaired users that uses in-building installations and Dijkstra’s algorithm to find the shortest route. I contributed to ideation, project planning, and prototype development.',
  },
  {
    type: 'scholarship',
    title: 'Ilimac Scholarship Awardee',
    organization: 'Yayasan Ilimac untuk Bangsa',
    date: 'Aug 2022',
    description:
      'Selected as 1 of 8 awardees from 300+ applicants (top 3%) for a competitive high school scholarship with a year-long mentoring and training program.',
  },
];
