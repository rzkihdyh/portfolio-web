export interface Experience {
  organization: string;
  role: string;
  /** Free-form period label, e.g. "Mar – Dec 2026". */
  period: string;
  location?: string;
  points: string[];
}

export const experience: Experience[] = [
  {
    organization: 'Apple Developer Academy @BINUS',
    role: 'Product & iOS Developer',
    period: 'Mar – Dec 2026',
    location: 'Tangerang',
    points: [
      'Selected as one of 200 learners from 20,000+ applicants (top 1%).',
      'Built 7 projects across iOS, AI, and IoT, taking each one from problem framing to a working product.',
      'Represented the Tangerang academy at the Indonesia Graduate Showcase, presenting our app’s approach and real-world impact to stakeholders and the public.',
    ],
  },
  {
    organization: 'Fakultas Ilmu Komputer, Universitas Indonesia',
    role: 'Teaching Assistant',
    period: 'Jun – Dec 2026',
    points: [
      'Assisted in 2 courses: Enterprise Application Architecture & Programming, and Calculus 1.',
      'Supported 130+ students through tutorial sessions, assignment grading, and feedback.',
      'Co-developed programming assignments, lab exercises, and quizzes aligned with each course’s learning objectives.',
    ],
  },
  {
    organization: 'Forum Ukhuwah dan Kajian Islam (FUKI) Fasilkom UI',
    role: 'IT Project Manager',
    period: 'May – Dec 2025',
    points: [
      'Delivered 3 external client projects end-to-end, with an average client satisfaction score of 4.8/5.',
      'Led the IT development team with structured PM tools to ship quality work on time.',
      'Kept developers, stakeholders, and other key parties aligned from kickoff to handover.',
    ],
  },
  {
    organization: 'COMPFEST',
    role: 'Vice Manager of Finance',
    period: 'Mar 2025 – Feb 2026',
    points: [
      'Co-led financial planning and budgeting for one of Indonesia’s largest student-run IT festivals, with 6,500+ attendees.',
      'Managed budget allocation, prepared financial reports, and started fundraising strategies to keep the event financially sustainable.',
    ],
  },
  {
    organization: 'AIESEC Universitas Indonesia',
    role: 'Future Leader Delegate',
    period: 'Oct 2024 – Jan 2025',
    points: ['Selected for a 3-month youth leadership program focused on leadership development and social impact.'],
  },
];
