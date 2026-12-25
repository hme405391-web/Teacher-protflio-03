import { useMemo, useState } from 'react';
import { Briefcase, ChevronDown, ChevronUp, FileText, GraduationCap } from 'lucide-react';
import { FACULTY_DATA } from '../data/faculty';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildTimeline } from '../utils/facultyFilters';
import { PageHeader } from '../components/PageHeader';
import { CvModal } from '../components/CvModal';

type TimelineMode = 'all' | 'education' | 'experience';

export function ExperiencePage() {
  usePageMeta(
    'Education & Experience',
    `Academic degrees, appointments, and career timeline of ${FACULTY_DATA.name}.`
  );

  const [mode, setMode] = useState<TimelineMode>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'exp-assoc-prof': true,
    'edu-phd': true,
  });
  const [cvOpen, setCvOpen] = useState(false);

  const timelineItems = useMemo(
    () => buildTimeline(FACULTY_DATA.education, FACULTY_DATA.experience, mode),
    [mode]
  );

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div>
      <PageHeader
        sectionLabel="Education & Experience"
        title="Academic Qualifications & Career Timeline"
        lead="Chronological record of formal degrees, research fellowships, faculty appointments, and applied engineering practice."
      >
        <button
          type="button"
          onClick={() => setCvOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-[#10243A]/25 text-[#10243A] hover:border-[#10243A] dark:border-[#3A5A7D] dark:text-[#F5F7FA] dark:hover:border-[#D4B16A] transition-colors whitespace-nowrap"
        >
          <FileText className="w-4 h-4" />
          {FACULTY_DATA.cvPdfUrl ? 'Download Full CV' : 'Printable CV Summary'}
        </button>
      </PageHeader>

      <section className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-10 py-14 lg:py-20">
        {/* Interactive Timeline Filter Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-slate-200 dark:border-[#1E3550]">
          <div
            role="tablist"
            aria-label="Filter timeline entries"
            className="inline-flex items-center gap-1 p-1 bg-[#F5F7FA] dark:bg-[#10243A] border border-slate-200 dark:border-[#243D59] self-start"
          >
            {(
              [
                { id: 'all', label: 'All Entries' },
                { id: 'experience', label: 'Academic Positions' },
                { id: 'education', label: 'Education' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={mode === tab.id}
                onClick={() => setMode(tab.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                  mode === tab.id
                    ? 'bg-[#10243A] text-white dark:bg-[#C5A059] dark:text-[#0A1624]'
                    : 'text-slate-600 hover:text-[#10243A] dark:text-[#B8C7D8] dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <p className="text-xs text-slate-500 dark:text-[#9CB0C6] tabular-nums">
            Showing {timelineItems.length} {timelineItems.length === 1 ? 'record' : 'records'}
          </p>
        </div>

        {/* Interactive Vertical Timeline */}
        <ol className="relative mt-10 space-y-8 before:content-[''] before:absolute before:left-[15px] md:before:left-[167px] before:top-2 before:bottom-2 before:w-px before:bg-slate-200 dark:before:bg-[#243D59]">
          {timelineItems.map((item) => {
            const isEducation = item.kind === 'education';
            const id = item.data.id;
            const isExpanded = Boolean(expandedIds[id]);

            return (
              <li key={id} className="relative grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8">
                {/* Date Rail */}
                <div className="pl-10 md:pl-0 md:col-span-3 md:text-right md:pr-8 pt-1">
                  <span className="font-mono text-xs sm:text-sm font-medium text-[#8A6929] dark:text-[#D4B16A] tabular-nums">
                    {item.data.startYear} – {item.data.endYear}
                  </span>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-[#9CB0C6]">
                    {isEducation ? 'Education' : 'Appointment'}
                  </p>
                </div>

                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className={`absolute left-[10px] md:left-[162px] top-2 w-[11px] h-[11px] rounded-full border-2 ${
                    isEducation
                      ? 'bg-white border-[#C5A059] dark:bg-[#0A1624] dark:border-[#D4B16A]'
                      : 'bg-[#10243A] border-[#10243A] dark:bg-[#D4B16A] dark:border-[#D4B16A]'
                  }`}
                />

                {/* Content Card */}
                <div className="pl-10 md:pl-2 md:col-span-9">
                  <article className="bg-white dark:bg-[#10243A] border border-slate-200 dark:border-[#243D59] p-6 sm:p-7 transition-shadow duration-200 hover:shadow-md">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="inline-flex items-center gap-2 text-xs text-slate-500 dark:text-[#9CB0C6] mb-2">
                          {isEducation ? (
                            <GraduationCap className="w-3.5 h-3.5 text-[#C5A059]" />
                          ) : (
                            <Briefcase className="w-3.5 h-3.5 text-[#C5A059]" />
                          )}
                          <span>{item.data.location}</span>
                        </div>
                        <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#10243A] dark:text-[#F5F7FA] leading-snug">
                          {isEducation ? `${item.data.degree} in ${item.data.field}` : item.data.role}
                        </h2>
                        <p className="mt-1 text-sm font-medium text-slate-700 dark:text-[#D6E0EC]">
                          {item.data.institution}
                          {!isEducation && item.data.department ? ` · ${item.data.department}` : ''}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleExpanded(id)}
                        aria-expanded={isExpanded}
                        aria-label={`${isExpanded ? 'Collapse' : 'Expand'} details for ${
                          isEducation ? item.data.degree : item.data.role
                        }`}
                        className="p-2 text-slate-500 hover:text-[#10243A] dark:text-[#9CB0C6] dark:hover:text-white transition-colors shrink-0"
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-[#B8C7D8]">
                      {item.data.summary}
                    </p>

                    {isExpanded && (
                      <div className="mt-5 pt-5 border-t border-slate-100 dark:border-[#1E3550] text-sm space-y-3">
                        {isEducation ? (
                          <>
                            {item.data.thesisTitle && (
                              <p className="text-slate-700 dark:text-[#D6E0EC]">
                                <span className="font-semibold text-[#10243A] dark:text-[#F5F7FA]">
                                  Thesis:
                                </span>{' '}
                                <span className="italic font-serif">{item.data.thesisTitle}</span>
                              </p>
                            )}
                            {item.data.honors && (
                              <p className="text-slate-600 dark:text-[#B8C7D8]">
                                <span className="font-semibold text-[#10243A] dark:text-[#F5F7FA]">
                                  Distinction:
                                </span>{' '}
                                {item.data.honors}
                              </p>
                            )}
                          </>
                        ) : (
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#9CB0C6] mb-2.5">
                              Key Responsibilities & Outcomes
                            </p>
                            <ul className="space-y-2 text-slate-600 dark:text-[#B8C7D8] list-disc pl-5">
                              {item.data.responsibilities.map((resp) => (
                                <li key={resp}>{resp}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}
