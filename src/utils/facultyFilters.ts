import type {
  AchievementCategory,
  AchievementEntry,
  EducationEntry,
  ExperienceEntry,
  PublicationEntry,
  PublicationType,
  SubjectEntry,
} from '../data/faculty';

export interface PublicationFilterOptions {
  query: string;
  year: string; // 'All' or stringified year e.g. '2025'
  type: 'All' | PublicationType;
}

export function getPublicationYears(publications: PublicationEntry[]): number[] {
  const unique = new Set<number>(publications.map((item) => item.year));
  return Array.from(unique).sort((a, b) => b - a);
}

export function filterPublications(
  publications: PublicationEntry[],
  options: PublicationFilterOptions
): PublicationEntry[] {
  const normalizedQuery = options.query.trim().toLowerCase();

  return publications
    .filter((pub) => {
      if (options.year !== 'All' && String(pub.year) !== options.year) {
        return false;
      }
      if (options.type !== 'All' && pub.type !== options.type) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }
      const haystack = [
        pub.title,
        pub.venue,
        pub.abstract,
        pub.doi,
        pub.type,
        String(pub.year),
        ...pub.authors,
        ...pub.keywords,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    })
    .sort((a, b) => {
      if (b.year !== a.year) return b.year - a.year;
      return a.title.localeCompare(b.title);
    });
}

export function formatCitation(pub: PublicationEntry): string {
  const authors = pub.authors.join(', ');
  const volPages = [pub.volumeIssue, pub.pages ? `pp. ${pub.pages}` : undefined]
    .filter(Boolean)
    .join(', ');
  const detail = volPages ? ` ${volPages}.` : '';
  return `${authors} (${pub.year}). ${pub.title}. ${pub.venue}.${detail} DOI: ${pub.doi}`;
}

export interface SubjectFilterOptions {
  level: 'All' | SubjectEntry['level'];
  term: 'All' | SubjectEntry['term'];
}

export function filterSubjects(
  subjects: SubjectEntry[],
  options: SubjectFilterOptions
): SubjectEntry[] {
  return subjects.filter((subject) => {
    if (options.level !== 'All' && subject.level !== options.level) {
      return false;
    }
    if (options.term !== 'All' && subject.term !== options.term) {
      return false;
    }
    return true;
  });
}

export type TimelineItem =
  | { kind: 'education'; sortYear: number; data: EducationEntry }
  | { kind: 'experience'; sortYear: number; data: ExperienceEntry };

export function buildTimeline(
  education: EducationEntry[],
  experience: ExperienceEntry[],
  filter: 'all' | 'education' | 'experience'
): TimelineItem[] {
  const parseEndYear = (value: string): number => {
    if (value.toLowerCase() === 'present') return 9999;
    const parsed = Number.parseInt(value, 10);
    return Number.isNaN(parsed) ? 0 : parsed;
  };

  const items: TimelineItem[] = [];

  if (filter === 'all' || filter === 'education') {
    for (const entry of education) {
      items.push({
        kind: 'education',
        sortYear: parseEndYear(entry.endYear),
        data: entry,
      });
    }
  }

  if (filter === 'all' || filter === 'experience') {
    for (const entry of experience) {
      items.push({
        kind: 'experience',
        sortYear: parseEndYear(entry.endYear),
        data: entry,
      });
    }
  }

  return items.sort((a, b) => {
    if (b.sortYear !== a.sortYear) return b.sortYear - a.sortYear;
    const startA = Number.parseInt(a.data.startYear, 10) || 0;
    const startB = Number.parseInt(b.data.startYear, 10) || 0;
    return startB - startA;
  });
}

export function filterAchievements(
  achievements: AchievementEntry[],
  category: 'All' | AchievementCategory
): AchievementEntry[] {
  if (category === 'All') return achievements;
  return achievements.filter((item) => item.category === category);
}

export interface ContactFormValues {
  name: string;
  email: string;
  affiliation: string;
  subject: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your full name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters long.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please select or enter an inquiry subject.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter a message before submitting.';
  } else if (values.message.trim().length < 20) {
    errors.message = 'Please provide at least 20 characters so your inquiry is clear.';
  }

  return errors;
}
