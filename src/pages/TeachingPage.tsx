import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Clock, Users, X } from 'lucide-react';
import { FACULTY_DATA, type SubjectEntry } from '../data/faculty';
import { usePageMeta } from '../hooks/usePageMeta';
import { filterSubjects } from '../utils/facultyFilters';
import { PageHeader } from '../components/PageHeader';

export function TeachingPage() {
  usePageMeta(
    'Teaching & Subjects',
    `Undergraduate and graduate courses taught by ${FACULTY_DATA.name}.`
  );

  const [level, setLevel] = useState<'All' | SubjectEntry['level']>('All');
  const [term, setTerm] = useState<'All' | SubjectEntry['term']>('All');
  const [activeSubject, setActiveSubject] = useState<SubjectEntry | null>(null);

  const filteredSubjects = useMemo(
    () => filterSubjects(FACULTY_DATA.subjects, { level, term }),
    [level, term]
  );

  useEffect(() => {
    if (!activeSubject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveSubject(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeSubject]);

  return (
    <div>
      <PageHeader
        sectionLabel="Teaching & Subjects"
        title="Curriculum & Course Portfolio"
        lead="Undergraduate foundations, laboratory studios, and graduate seminars in environmental hydraulics, watershed analysis, and resilient infrastructure."
      />

      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-14 lg:py-20">
        {/* Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-slate-200 dark:border-[#1E3550]">
          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Filter courses by level"
              className="inline-flex items-center gap-1 p-1 bg-[#F5F7FA] dark:bg-[#10243A] border border-slate-200 dark:border-[#243D59]"
            >
              {(['All', 'Undergraduate', 'Graduate'] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setLevel(item)}
                  aria-pressed={level === item}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                    level === item
                      ? 'bg-[#10243A] text-white dark:bg-[#C5A059] dark:text-[#0A1624]'
                      : 'text-slate-600 hover:text-[#10243A] dark:text-[#B8C7D8] dark:hover:text-white'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <label className="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-600 dark:text-[#B8C7D8]">
              <span className="sr-only">Filter by term</span>
              <select
                value={term}
                onChange={(e) => setTerm(e.target.value as 'All' | SubjectEntry['term'])}
                className="px-3.5 py-2 text-xs sm:text-sm bg-white dark:bg-[#10243A] border border-slate-200 dark:border-[#243D59] text-[#10243A] dark:text-[#F5F7FA]"
              >
                <option value="All">All Terms</option>
                <option value="Fall">Fall Term</option>
                <option value="Spring">Spring Term</option>
                <option value="Annual">Annual Offering</option>
              </select>
            </label>
          </div>

          <p className="text-xs text-slate-500 dark:text-[#9CB0C6] tabular-nums">
            Showing {filteredSubjects.length} of {FACULTY_DATA.subjects.length} courses
          </p>
        </div>

        {/* Subject Grid */}
        {filteredSubjects.length === 0 ? (
          <div className="py-16 text-center">
            <p className="font-serif text-xl text-[#10243A] dark:text-[#F5F7FA]">
              No courses match the selected filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setLevel('All');
                setTerm('All');
              }}
              className="mt-4 px-4 py-2 text-sm font-medium border border-[#10243A]/25 text-[#10243A] dark:border-[#3A5A7D] dark:text-[#D4B16A]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {filteredSubjects.map((subject) => (
              <article
                key={subject.id}
                className="flex flex-col justify-between bg-white dark:bg-[#10243A] border border-slate-200 dark:border-[#243D59] p-7 lg:p-8 transition-shadow duration-200 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-[#9CB0C6]">
                    <span className="font-mono font-medium text-[#8A6929] dark:text-[#D4B16A]">
                      {subject.code}
                    </span>
                    <span>
                      {subject.level} · {subject.term}
                    </span>
                  </div>

                  <h2 className="mt-3 font-serif text-2xl font-semibold text-[#10243A] dark:text-[#F5F7FA] leading-snug">
                    {subject.title}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-[#B8C7D8]">
                    {subject.description}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-slate-600 dark:text-[#B8C7D8]">
                    {subject.topics.map((topic) => (
                      <li key={topic} className="py-1 border-b border-slate-100 dark:border-[#1E3550]">
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-200 dark:border-[#1E3550] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-[#9CB0C6]">
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <BookOpen className="w-3.5 h-3.5 text-[#C5A059]" />
                      {subject.credits} cr
                    </span>
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <Users className="w-3.5 h-3.5 text-[#C5A059]" />
                      {subject.enrollmentTypical}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveSubject(subject)}
                    className="text-sm font-medium text-[#10243A] dark:text-[#D4B16A] hover:underline underline-offset-4 whitespace-nowrap"
                  >
                    View Syllabus Overview
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Syllabus Overview Modal */}
      {activeSubject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1624]/70 backdrop-blur-xs p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="syllabus-modal-title"
          onClick={() => setActiveSubject(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[86vh] overflow-y-auto bg-white dark:bg-[#10243A] border border-slate-200 dark:border-[#243D59] shadow-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200 dark:border-[#243D59]">
              <div>
                <p className="font-mono text-xs text-[#8A6929] dark:text-[#D4B16A]">
                  {activeSubject.code} · {activeSubject.level} · {activeSubject.term}
                </p>
                <h2
                  id="syllabus-modal-title"
                  className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#10243A] dark:text-[#F5F7FA]"
                >
                  {activeSubject.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveSubject(null)}
                aria-label="Close syllabus overview"
                className="p-2 text-slate-500 hover:text-[#10243A] dark:text-[#9CB0C6] dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 space-y-6 text-sm text-slate-700 dark:text-[#D6E0EC] leading-relaxed">
              <p>{activeSubject.description}</p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-[#F5F7FA] dark:bg-[#0A1624] border border-slate-200 dark:border-[#243D59]">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-slate-500 dark:text-[#9CB0C6]">
                    Format
                  </dt>
                  <dd className="mt-1 font-medium text-[#10243A] dark:text-[#F5F7FA] inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#C5A059]" />
                    {activeSubject.format}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-slate-500 dark:text-[#9CB0C6]">
                    Prerequisites
                  </dt>
                  <dd className="mt-1 font-medium text-[#10243A] dark:text-[#F5F7FA]">
                    {activeSubject.prerequisites}
                  </dd>
                </div>
              </dl>

              <div>
                <h3 className="font-serif text-lg font-semibold text-[#10243A] dark:text-[#F5F7FA] mb-2">
                  Core Topics
                </h3>
                <ul className="list-disc pl-5 space-y-1.5 text-slate-600 dark:text-[#B8C7D8]">
                  {activeSubject.topics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-serif text-lg font-semibold text-[#10243A] dark:text-[#F5F7FA] mb-2">
                  Learning Outcomes
                </h3>
                <ul className="list-disc pl-5 space-y-1.5 text-slate-600 dark:text-[#B8C7D8]">
                  {activeSubject.outcomes.map((outcome) => (
                    <li key={outcome}>{outcome}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-[#243D59] flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveSubject(null)}
                  className="px-5 py-2 text-sm font-medium bg-[#10243A] text-white hover:bg-[#17324F] dark:bg-[#C5A059] dark:text-[#0A1624] transition-colors"
                >
                  Close Overview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
