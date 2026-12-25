import { useMemo, useState } from 'react';
import { Check, ChevronDown, ChevronUp, Copy, Search, X } from 'lucide-react';
import { FACULTY_DATA, type PublicationType } from '../data/faculty';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  filterPublications,
  formatCitation,
  getPublicationYears,
} from '../utils/facultyFilters';
import { PageHeader } from '../components/PageHeader';

const PUB_TYPES: Array<'All' | PublicationType> = [
  'All',
  'Journal Article',
  'Conference Paper',
  'Book Chapter',
  'Technical Report',
];

export function PublicationsPage() {
  usePageMeta(
    'Publications',
    `Searchable bibliography of peer-reviewed articles, conference papers, chapters, and reports by ${FACULTY_DATA.name}.`
  );

  const [query, setQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [selectedType, setSelectedType] = useState<'All' | PublicationType>('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const years = useMemo(() => getPublicationYears(FACULTY_DATA.publications), []);

  const filtered = useMemo(
    () =>
      filterPublications(FACULTY_DATA.publications, {
        query,
        year: selectedYear,
        type: selectedType,
      }),
    [query, selectedYear, selectedType]
  );

  const hasActiveFilters = query.trim() !== '' || selectedYear !== 'All' || selectedType !== 'All';

  const resetFilters = () => {
    setQuery('');
    setSelectedYear('All');
    setSelectedType('All');
  };

  const handleCopyCitation = async (id: string) => {
    const pub = FACULTY_DATA.publications.find((item) => item.id === id);
    if (!pub) return;
    const text = formatCitation(pub);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback for restricted clipboard permissions
      const area = document.createElement('textarea');
      area.value = text;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
      } finally {
        document.body.removeChild(area);
      }
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === id ? null : current));
    }, 2200);
  };

  return (
    <div>
      <PageHeader
        sectionLabel="Publications"
        title="Publications & Scholarly Archive"
        lead="Searchable bibliography of demonstration journal articles, conference proceedings, book chapters, and civic technical reports. All DOIs shown are fictional placeholders."
      />

      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-14 lg:py-20">
        {/* Search & Filter Toolbar */}
        <div className="bg-[#F5F7FA] dark:bg-[#10243A] border border-slate-200 dark:border-[#243D59] p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4" role="search">
            {/* Search Input */}
            <div className="md:col-span-8 relative">
              <label htmlFor="pub-search" className="sr-only">
                Search publications by title, author, keyword, venue, or DOI
              </label>
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="pub-search"
                type="text"
                role="searchbox"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by title, author, keyword, venue, or DOI…"
                className="w-full h-11 pl-10 pr-10 text-sm bg-white dark:bg-[#0A1624] border border-slate-200 dark:border-[#2D4A6A] text-[#10243A] dark:text-[#F5F7FA] placeholder:text-slate-400 dark:placeholder:text-[#7F98B3]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-[#10243A] dark:hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Year Select */}
            <div className="md:col-span-4">
              <label htmlFor="pub-year" className="sr-only">
                Filter publications by year
              </label>
              <select
                id="pub-year"
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="w-full h-11 px-3.5 text-sm bg-white dark:bg-[#0A1624] border border-slate-200 dark:border-[#2D4A6A] text-[#10243A] dark:text-[#F5F7FA]"
              >
                <option value="All">All Years ({FACULTY_DATA.publications.length})</option>
                {years.map((year) => {
                  const count = FACULTY_DATA.publications.filter((p) => p.year === year).length;
                  return (
                    <option key={year} value={String(year)}>
                      {year} ({count})
                    </option>
                  );
                })}
              </select>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-1">
            <div
              role="group"
              aria-label="Filter publications by type"
              className="flex flex-wrap items-center gap-1.5"
            >
              {PUB_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSelectedType(type)}
                  aria-pressed={selectedType === type}
                  className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    selectedType === type
                      ? 'bg-[#10243A] text-white dark:bg-[#C5A059] dark:text-[#0A1624]'
                      : 'bg-white dark:bg-[#0A1624] border border-slate-200 dark:border-[#2D4A6A] text-slate-600 hover:text-[#10243A] dark:text-[#B8C7D8] dark:hover:text-white'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-[#9CB0C6]">
              <span className="tabular-nums" aria-live="polite">
                Showing {filtered.length} of {FACULTY_DATA.publications.length} publications
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="font-medium text-[#8A6929] dark:text-[#D4B16A] hover:underline underline-offset-4 whitespace-nowrap"
                >
                  Reset filters
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Bibliography Listing */}
        {filtered.length === 0 ? (
          <div className="py-20 text-center border-b border-slate-200 dark:border-[#1E3550]">
            <h2 className="font-serif text-2xl text-[#10243A] dark:text-[#F5F7FA]">
              No publications match your search
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-[#B8C7D8]">
              Try broadening your search terms or selecting a different publication year or type.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 px-5 py-2.5 text-sm font-medium bg-[#10243A] text-white dark:bg-[#C5A059] dark:text-[#0A1624]"
            >
              Show All Publications
            </button>
          </div>
        ) : (
          <ol className="mt-10 divide-y divide-slate-200 dark:divide-[#1E3550] border-t border-b border-slate-200 dark:border-[#1E3550]">
            {filtered.map((pub) => {
              const isExpanded = expandedId === pub.id;
              const isCopied = copiedId === pub.id;

              return (
                <li key={pub.id} className="py-8">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8">
                    {/* Year & Type Column */}
                    <div className="lg:col-span-2 flex items-center gap-3 lg:flex-col lg:items-start lg:gap-1 pt-0.5">
                      <span className="font-mono text-sm font-medium text-[#8A6929] dark:text-[#D4B16A] tabular-nums">
                        {pub.year}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-[#9CB0C6]">
                        {pub.type}
                      </span>
                    </div>

                    {/* Bibliographic Content */}
                    <div className="lg:col-span-10">
                      <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#10243A] dark:text-[#F5F7FA] leading-snug">
                        {pub.title}
                      </h2>

                      <p className="mt-2 text-sm text-slate-700 dark:text-[#D6E0EC]">
                        {pub.authors.map((author, idx) => (
                          <span key={author}>
                            <span
                              className={
                                author.startsWith('Halstead')
                                  ? 'font-semibold text-[#10243A] dark:text-white underline decoration-[#C5A059]/60 underline-offset-2'
                                  : ''
                              }
                            >
                              {author}
                            </span>
                            {idx < pub.authors.length - 1 ? ', ' : ''}
                          </span>
                        ))}
                      </p>

                      <p className="mt-1.5 text-sm italic text-slate-600 dark:text-[#B8C7D8]">
                        {pub.venue}
                        {pub.volumeIssue ? `, ${pub.volumeIssue}` : ''}
                        {pub.pages ? `, pp. ${pub.pages}` : ''}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
                        <span className="font-mono text-slate-500 dark:text-[#9CB0C6]">
                          DOI: {pub.doi}
                        </span>

                        <button
                          type="button"
                          onClick={() => setExpandedId(isExpanded ? null : pub.id)}
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1 font-medium text-[#10243A] dark:text-[#D4B16A] hover:underline underline-offset-4"
                        >
                          {isExpanded ? 'Hide abstract' : 'Read abstract'}
                          {isExpanded ? (
                            <ChevronUp className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleCopyCitation(pub.id)}
                          className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-[#10243A] dark:text-[#B8C7D8] dark:hover:text-white transition-colors"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#8A6929] dark:text-[#D4B16A]" />
                              <span className="text-[#8A6929] dark:text-[#D4B16A]">Citation copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy citation</span>
                            </>
                          )}
                        </button>
                      </div>

                      {isExpanded && (
                        <div className="mt-5 p-5 bg-[#F5F7FA] dark:bg-[#10243A] border border-slate-200 dark:border-[#243D59] space-y-3">
                          <p className="text-sm leading-relaxed text-slate-700 dark:text-[#D6E0EC]">
                            {pub.abstract}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-[#9CB0C6]">
                            Keywords: {pub.keywords.join(' · ')}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </section>
    </div>
  );
}
