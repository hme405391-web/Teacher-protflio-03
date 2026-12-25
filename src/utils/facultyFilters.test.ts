import test from 'node:test';
import assert from 'node:assert/strict';
import { FACULTY_DATA } from '../data/faculty';
import {
  buildTimeline,
  filterAchievements,
  filterPublications,
  filterSubjects,
  formatCitation,
  getPublicationYears,
  validateContactForm,
} from './facultyFilters';

test('getPublicationYears returns descending unique years', () => {
  const years = getPublicationYears(FACULTY_DATA.publications);
  assert.ok(years.length > 0);
  for (let i = 1; i < years.length; i += 1) {
    assert.ok(years[i - 1] > years[i], 'years must be strictly descending');
  }
  assert.equal(years[0], 2026);
});

test('filterPublications filters by query, year, and type accurately', () => {
  const all = filterPublications(FACULTY_DATA.publications, {
    query: '',
    year: 'All',
    type: 'All',
  });
  assert.equal(all.length, FACULTY_DATA.publications.length);

  const byYear = filterPublications(FACULTY_DATA.publications, {
    query: '',
    year: '2025',
    type: 'All',
  });
  assert.equal(byYear.length, 2);
  assert.ok(byYear.every((p) => p.year === 2025));

  const byQuery = filterPublications(FACULTY_DATA.publications, {
    query: 'bioretention',
    year: 'All',
    type: 'Journal Article',
  });
  assert.equal(byQuery.length, 1);
  assert.equal(byQuery[0].id, 'pub-2026-01');

  const noMatch = filterPublications(FACULTY_DATA.publications, {
    query: 'zzznomatchzzz',
    year: 'All',
    type: 'All',
  });
  assert.equal(noMatch.length, 0);
});

test('formatCitation produces clean academic citation string', () => {
  const citation = formatCitation(FACULTY_DATA.publications[0]);
  assert.ok(citation.includes('Halstead, M.'));
  assert.ok(citation.includes('(2026)'));
  assert.ok(citation.includes('DOI: 10.0000/demo-juws.2026.014'));
});

test('filterSubjects filters by level and term', () => {
  const gradOnly = filterSubjects(FACULTY_DATA.subjects, {
    level: 'Graduate',
    term: 'All',
  });
  assert.equal(gradOnly.length, 2);
  assert.ok(gradOnly.every((s) => s.level === 'Graduate'));

  const springUndergrad = filterSubjects(FACULTY_DATA.subjects, {
    level: 'Undergraduate',
    term: 'Spring',
  });
  assert.equal(springUndergrad.length, 2);
});

test('buildTimeline merges education and experience with current roles first', () => {
  const all = buildTimeline(FACULTY_DATA.education, FACULTY_DATA.experience, 'all');
  assert.equal(all.length, FACULTY_DATA.education.length + FACULTY_DATA.experience.length);
  assert.equal(all[0].kind, 'experience');
  assert.equal(all[0].data.endYear, 'Present');

  const eduOnly = buildTimeline(FACULTY_DATA.education, FACULTY_DATA.experience, 'education');
  assert.equal(eduOnly.length, FACULTY_DATA.education.length);
  assert.ok(eduOnly.every((item) => item.kind === 'education'));
});

test('filterAchievements narrows by category cleanly', () => {
  const certs = filterAchievements(FACULTY_DATA.achievements, 'Certification');
  assert.equal(certs.length, 2);
  assert.ok(certs.every((a) => a.category === 'Certification'));
});

test('validateContactForm rejects empty or invalid inputs and accepts valid data', () => {
  const emptyErrors = validateContactForm({
    name: '',
    email: '',
    affiliation: '',
    subject: '',
    message: '',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.subject);
  assert.ok(emptyErrors.message);

  const badEmailErrors = validateContactForm({
    name: 'Avery Patel',
    email: 'not-an-email',
    affiliation: 'City Lab',
    subject: 'Research Collaboration',
    message: 'Hello, I would like to discuss potential watershed collaboration.',
  });
  assert.equal(badEmailErrors.name, undefined);
  assert.ok(badEmailErrors.email);
  assert.equal(badEmailErrors.message, undefined);

  const validErrors = validateContactForm({
    name: 'Avery Patel',
    email: 'avery.patel@example.edu',
    affiliation: 'Alderbrook Institute',
    subject: 'Speaking Invitation',
    message: 'We would be honored to invite you to speak at our autumn seminar.',
  });
  assert.deepEqual(validErrors, {});
});
