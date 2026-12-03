import type { Contact } from '../types';

export const profile = {
  name: 'Rizki Laeli',
  firstName: 'Rizki',
  lastName: 'Laeli',
  role: 'Product & Data',
  school: 'Information Systems · Universitas Indonesia',
  description:
    'Final-year Information Systems student at Universitas Indonesia, interested in product management and data analytics.',
  /** Linked from the nav only; not shown as a section. */
  resumeUrl: 'https://drive.google.com/file/d/1wpqhiO3WSdlUOQYayV-_cdn86kJ4jqE8/view?usp=sharing',
};

export const contacts: Contact[] = [
  { kind: 'linkedin', label: 'LinkedIn', handle: 'in/rzkihdyh', url: 'https://www.linkedin.com/in/rzkihdyh/' },
  { kind: 'github', label: 'GitHub', handle: '@rzkihdyh', url: 'https://github.com/rzkihdyh' },
  { kind: 'email', label: 'Email', handle: 'rizkihidayatul22@gmail.com', url: 'mailto:rizkihidayatul22@gmail.com' },
  { kind: 'medium', label: 'Medium', handle: '@rzkihdyh_', url: 'https://medium.com/@rzkihdyh_' },
];

/** Where the Blog section reads from and links to. */
export const medium = {
  profileUrl: 'https://medium.com/@rzkihdyh_',
  feedUrl: 'https://medium.com/feed/@rzkihdyh_',
};
