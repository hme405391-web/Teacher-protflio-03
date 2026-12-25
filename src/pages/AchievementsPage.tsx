import { useEffect, useMemo, useState } from 'react';
import { Award, X } from 'lucide-react';
import {
  FACULTY_DATA,
  type AchievementCategory,
  type AchievementEntry,
} from '../data/faculty';
import { usePageMeta } from '../hooks/usePageMeta';
import { filterAchievements } from '../utils/facultyFilters';
import { PageHeader } from '../components/PageHeader';
import { AcademicImage } from '../components/AcademicImage';

const CATEGORIES: Array<'All' | AchievementCategory> = [
  'All',
  'Award',
  'Fellowship',
  'Certification',
  'Keynote',
  'Service',
];

function SealEmblem({ label }: { label: string }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-[#10243A] dark:bg-[#0D1E31] text-[#F5F7FA] p-6 relative overflow-hidden">
      <svg
        width="88"
        height="88"
        viewBox="0 0 88 88"
        fill="none"
        aria-hidden="true"
        className="text-[#C5A059] opacity-90"
      >
        <circle cx="44" cy="44" r="38" stroke="currentColor" strokeWidth="1" />
        <circle cx="44" cy="44" r="31" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 3" />
        <path
          d="M44 20L50 35L66 36L54 46L57 62L44 53L31 62L34 46L22 36L38 35L44 20Z"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="none"
        />
      </svg>
      <p className="mt-4 text-xs font-mono tracking-wider uppercase text-[#D4B16A]">
        {label}
      </p>
    </div>
  );
}

export function AchievementsPage() {
  usePageMeta(
    'Achievements & Certifications',
    `Selected awards, fellowships, certifications, keynote lectures, and service by ${FACULTY_DATA.name}.`
  );

  const [category, setCategory] = useState<'All' | AchievementCategory>('All');
  const [selectedItem, setSelectedItem] = useState<AchievementEntry | null>(null);

  const filtered = useMemo(
    () => filterAchievements(FACULTY_DATA.achievements, category),
    [category]
  );

  useEffect(() => {
    if (!selectedItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedItem]);

  return (
    <div>
      <PageHeader
        sectionLabel="Achievements & Certifications"
        title="Honors, Licensure & Academic Service"
        lead="Curated gallery of fictional demonstration awards, teaching fellowships, invited keynotes, certifications, and editorial appointments."
      />

      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-14 lg:py-20">
        {/* Category Filter Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-slate-200 dark:border-[#1E3550]">
          <div
            role="group"
            aria-label="Filter achievements by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                aria-pressed={category === cat}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                  category === cat
                    ? 'bg-[#10243A] text-white dark:bg-[#C5A059] dark:text-[#0A1624]'
                    : 'bg-[#F5F7FA] dark:bg-[#10243A] border border-slate-200 dark:border-[#243D59] text-slate-600 hover:text-[#10243A] dark:text-[#B8C7D8] dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <p className="text-xs text-slate-500 dark:text-[#9CB0C6] tabular-nums">
            Showing {filtered.length} {filtered.length === 1 ? 'item' : 'items'}
          </p>
        </div>

        {/* Achievement Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              className="group text-left flex flex-col bg-white dark:bg-[#10243A] border border-slate-200 dark:border-[#243D59] overflow-hidden transition-shadow duration-200 hover:shadow-lg"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#10243A]">
                {item.imageUrl ? (
                  <AcademicImage
                    src={item.imageUrl}
                    alt={item.imageAlt || item.title}
                    fallbackLabel={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <SealEmblem label={item.category} />
                )}
              </div>

              <div className="flex-1 flex flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-[#9CB0C6]">
                    <span className="font-mono font-medium text-[#8A6929] dark:text-[#D4B16A] tabular-nums">
                      {item.year}
                    </span>
                    <span>{item.category}</span>
                  </div>

                  <h2 className="mt-3 font-serif text-xl font-semibold text-[#10243A] dark:text-[#F5F7FA] leading-snug group-hover:text-[#8A6929] dark:group-hover:text-[#D4B16A] transition-colors">
                    {item.title}
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-[#B8C7D8]">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-[#1E3550] flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-[#9CB0C6]">
                  <span className="truncate">{item.organization}</span>
                  <span className="font-medium text-[#10243A] dark:text-[#D4B16A] shrink-0">
                    Inspect
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Achievement Detail Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1624]/75 backdrop-blur-xs p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="achievement-modal-title"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="w-full max-w-2xl bg-white dark:bg-[#10243A] border border-slate-200 dark:border-[#243D59] shadow-2xl overflow-hidden max-h-[88vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/8] w-full bg-[#10243A]">
              {selectedItem.imageUrl ? (
                <AcademicImage
                  src={selectedItem.imageUrl}
                  alt={selectedItem.imageAlt || selectedItem.title}
                  fallbackLabel={selectedItem.title}
                />
              ) : (
                <SealEmblem label={`${selectedItem.category} · ${selectedItem.year}`} />
              )}
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close achievement detail dialog"
                className="absolute top-4 right-4 p-2 bg-[#0A1624]/80 text-white hover:bg-[#0A1624] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-[#9CB0C6]">
                  <Award className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>{selectedItem.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{selectedItem.year}</span>
                  {selectedItem.location && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{selectedItem.location}</span>
                    </>
                  )}
                </div>

                <h2
                  id="achievement-modal-title"
                  className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#10243A] dark:text-[#F5F7FA]"
                >
                  {selectedItem.title}
                </h2>
                <p className="mt-1 text-sm font-medium text-slate-700 dark:text-[#D6E0EC]">
                  {selectedItem.organization}
                </p>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-[#B8C7D8]">
                {selectedItem.summary}
              </p>

              {(selectedItem.citationNote || selectedItem.credentialId) && (
                <dl className="p-4 bg-[#F5F7FA] dark:bg-[#0A1624] border border-slate-200 dark:border-[#243D59] space-y-2 text-xs">
                  {selectedItem.credentialId && (
                    <div>
                      <dt className="text-slate-500 dark:text-[#9CB0C6]">Credential Reference</dt>
                      <dd className="font-mono text-[#10243A] dark:text-[#D4B16A] mt-0.5">
                        {selectedItem.credentialId}
                      </dd>
                    </div>
                  )}
                  {selectedItem.citationNote && (
                    <div>
                      <dt className="text-slate-500 dark:text-[#9CB0C6]">Citation Note</dt>
                      <dd className="text-slate-700 dark:text-[#D6E0EC] mt-0.5">
                        {selectedItem.citationNote}
                      </dd>
                    </div>
                  )}
                </dl>
              )}

              <div className="pt-3 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="px-5 py-2 text-sm font-medium bg-[#10243A] text-white hover:bg-[#17324F] dark:bg-[#C5A059] dark:text-[#0A1624] transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
